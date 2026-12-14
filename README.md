# PRMS: HL7 → FHIR practice prototype

A small, working prototype of the interoperability part of the PRMS SRS (section 2.8.4: standard data models such as HL7/FHIR for exchanging data with external systems).

It is a **practice project** with test data only. It is not production code.

## What it does

A patient stored in PostgreSQL is exported as an **HL7 v2** message, converted to a **FHIR Patient** resource by an integration engine, and both are shown side by side in the React patient details page.

```
React (patient details page)
   │  POST /patients/{id}/send-to-mirth
   ▼
Spring Boot ── reads the patient ──▶ PostgreSQL
   │  builds an HL7 v2 message (ADT^A04)
   │  POST http://localhost:8082  (plain text)
   ▼
Open Integration Engine channel "HL7 to FHIR"
   │  JavaScript transformer: HL7 PID fields → FHIR Patient JSON
   │  POST http://localhost:8080/fhir/receive
   ▼
Spring Boot (/fhir/receive) keeps the FHIR and returns it
   │  the reply travels back: Spring → engine → Spring → React
   ▼
React shows the HL7 (left) and the FHIR (right)
```

In a real deployment the engine would send the FHIR to an external system (for example Epic or Cerner). Here Spring plays that system through `/fhir/receive`, so the result is visible without one.

The FHIR output is **not** stored in PostgreSQL. Spring only keeps the last one in memory.

## A note about Mirth

Mirth Connect became a paid commercial product starting with version 4.6. This prototype uses **Open Integration Engine (OIE) 4.7.0**, a free open-source fork of Mirth, so it is free to run. The channel is exported as XML in `integration/`, and the same channel concepts (source, transformer, destination) apply to both.

## Stack

| Part | Technology |
|---|---|
| Frontend | React (Vite), react-router-dom |
| Backend | Spring Boot 4.2, Spring Web, Spring Data JPA, JDK 17+ (tested on JDK 27) |
| Database | PostgreSQL (database name: `prms`) |
| Integration engine | Open Integration Engine 4.7.0 |

## Ports

| Port | Used by |
|---|---|
| 5173 | React dev server |
| 8080 | Spring Boot API |
| 8082 | Engine channel (HTTP Listener) |
| 8090 | Engine web page (changed from the default 8080 to avoid a clash with Spring) |
| 8443 | Engine API and Administrator connection |
| 5432 | PostgreSQL |

## Folder layout

This repository is the React project (`src`, `package.json` and so on at the root). The prototype adds two folders next to it:

```
backend/       Spring Boot project
integration/   hl7-to-fhir-channel.xml (exported engine channel)
```

The React part of the prototype is in `src/pages/ClinicalTeam/`: `ClinicalPatients.jsx` loads the patient list from the backend, and `AddPatients/InteropPanel.jsx` is the HL7 → FHIR panel.

## How to run it

Start things in this order.

### 1. PostgreSQL

1. Install PostgreSQL and create an empty database:

   ```sql
   CREATE DATABASE prms;
   ```

2. Tables are created automatically by Spring on first start (`spring.jpa.hibernate.ddl-auto=update`).

### 2. Backend (Spring Boot)

1. Set the database password as an environment variable (it is not stored in the repo):

   ```powershell
   $env:DB_PASSWORD = "your-postgres-password"
   ```

2. Check `backend/src/main/resources/application.properties`. It expects:

   ```properties
   spring.datasource.url=jdbc:postgresql://localhost:5432/prms
   spring.datasource.username=postgres
   spring.datasource.password=${DB_PASSWORD}
   spring.jpa.hibernate.ddl-auto=update
   ```

3. Run it from your IDE (main class `PrmsBackendApplication`), or from the `backend` folder:

   ```powershell
   ./mvnw spring-boot:run
   ```

4. Check that it works: open `http://localhost:8080/patients`. You should see a JSON array (empty at first).

### 3. Integration engine

1. Install **Open Integration Engine 4.7.0** (the Windows x64 installer with the bundled JRE).
2. In the install folder, open `conf/mirth.properties`, change `http.port = 8080` to `http.port = 8090`, and restart the engine service. This keeps 8080 free for Spring.
3. On a fresh install the administrator password is **not** `admin`. It is generated on first start and printed in the server log (search the `logs` folder for "Initial admin password"). Change it when asked.
4. Open the Administrator. It needs a launcher and a **JavaFX-enabled JDK** (for example a "Full" JDK build that includes JavaFX). Connect to `https://localhost:8443` with user `admin`.
5. **Import the channel:** Channels → Import Channel → choose `integration/hl7-to-fhir-channel.xml`.
6. **Deploy the channel.** It should show a green **Started** status on the Dashboard.

If you prefer to build the channel by hand, this is what it contains:

| Setting | Value |
|---|---|
| Channel name | `HL7 to FHIR` |
| Source data type (inbound) | HL7 v2.x |
| Source connector | HTTP Listener, port `8082`, response = Destination 1 |
| Source transformer | One JavaScript step (see below) |
| Destination 1 | HTTP Sender, `POST http://localhost:8080/fhir/receive`, content type `application/json`, content `${fhir}` |

Transformer script:

```js
var id     = msg['PID']['PID.3']['PID.3.1'].toString();
var family = msg['PID']['PID.5']['PID.5.1'].toString();
var given  = msg['PID']['PID.5']['PID.5.2'].toString();
var dob    = msg['PID']['PID.7']['PID.7.1'].toString();
var city   = msg['PID']['PID.11']['PID.11.3'].toString();
var phone  = msg['PID']['PID.13']['PID.13.1'].toString();

var fhir = {
  resourceType: 'Patient',
  id: id,
  name: [{ use: 'official', family: family, given: [given] }],
  telecom: [{ system: 'phone', value: phone }],
  birthDate: dob.length == 8
      ? dob.substring(0, 4) + '-' + dob.substring(4, 6) + '-' + dob.substring(6, 8)
      : '',
  address: [{ city: city }]
};

channelMap.put('fhir', JSON.stringify(fhir));
```

### 4. Frontend (React)

From the repository root:

```powershell
npm install
npm run dev
```

Open the address Vite prints (normally `http://localhost:5173`). The backend allows this origin through CORS; if your port is different, change `@CrossOrigin` in the Spring controllers.

## Try it

1. In the React app, open **Patients → Add new patient** and create a patient with a full name, birth date and city. Or create one from PowerShell:

   ```powershell
   Invoke-RestMethod -Method Post -Uri http://localhost:8080/patients -ContentType "application/json" -Body '{"nationalId":"111","englishName":"Jana Mohamed Ismail","arabicName":"Jana","phone":"010","city":"Alexandria","birthDate":"2023-05-12"}'
   ```

2. Open that patient from the list to get to the details page.
3. Click **Send to integration engine**. The HL7 message appears on the left and the FHIR Patient on the right.

Without the UI:

```powershell
Invoke-RestMethod http://localhost:8080/patients/1/hl7
Invoke-RestMethod -Method Post http://localhost:8080/patients/1/send-to-mirth | ConvertTo-Json -Depth 5
```

In the engine's Dashboard, the channel's **Received** and **Sent** counters go up with each request. Double-click the channel to open a message and see it before and after the transformer.

## Backend endpoints

| Method | Path | What it does |
|---|---|---|
| POST | `/patients` | Saves a patient and creates an "Evaluate patient" task for the practitioner |
| GET | `/patients` | Lists all patients |
| GET | `/inbox?role=PRACTITIONER` | Lists open tasks for a role |
| GET | `/patients/{id}/hl7` | Builds an HL7 v2 ADT^A04 message for a patient (plain text) |
| POST | `/patients/{id}/send-to-mirth` | Sends that HL7 message to the engine and returns the FHIR it produces |
| POST | `/fhir/receive` | Receives the FHIR from the engine (plays the "receiving system") |
| GET | `/fhir/last` | Shows the last FHIR received |
| POST | `/hl7-to-fhir` | The same HL7 → FHIR conversion written in plain Java (for comparison with the engine) |

## HL7 → FHIR field mapping

| HL7 v2 field | Meaning | FHIR Patient field |
|---|---|---|
| PID-3 | Patient identifier | `id` |
| PID-5 | Name (family^given) | `name[0].family`, `name[0].given` |
| PID-7 | Date of birth (`yyyyMMdd`) | `birthDate` (`yyyy-MM-dd`) |
| PID-11 | Address (street^other^city) | `address[0].city` |
| PID-13 | Phone | `telecom[0].value` |

Names are split simply: the first word is `given` and the rest is `family`, so a one-word name gives an empty `family`.

## Known limits

- Local demo with fake data. No authentication or security.
- Minimal, hand-written mapping of a few PID fields. Not a complete HL7 → FHIR mapping.
- The FHIR result is kept in memory only, not in the database.
- Only one message type (ADT^A04) and one direction (our data → HL7 → FHIR).
- The Arabic name is stored but not included in the HL7 or FHIR output.

## Ideas for next steps

- Store the received FHIR in a table.
- Map more fields (gender, Arabic name, national ID as an identifier).
- Reverse direction: receive an HL7 message from outside and create a patient from it.
- Add authentication and validate the FHIR against the standard.
