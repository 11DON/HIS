package com.techverse.prms_backend;

import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestClient;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class InteropController {

    private final PatientRepository patients;
    private final RestClient http = RestClient.create();
    private String lastFhir = "(nothing received yet)";

    public InteropController(PatientRepository patients) {
        this.patients = patients;
    }

    // 1) Our patient -> HL7 v2 message (ADT^A04 = "register a patient")
    @GetMapping(value = "/patients/{id}/hl7", produces = "text/plain")
    public String toHl7(@PathVariable Long id) {
        Patient p = patients.findById(id).orElseThrow();
        String time = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMddHHmmss"));
        String dob = p.getBirthDate() == null ? "" : p.getBirthDate().format(DateTimeFormatter.BASIC_ISO_DATE);

        return "MSH|^~\\&|PRMS|TECHVERSE|EPIC|HOSPITAL|" + time + "||ADT^A04|MSG" + p.getId() + "|P|2.5\n"
                + "EVN|A04|" + time + "\n"
                + "PID|1||" + p.getId() + "^^^PRMS^MR||" + family(p) + "^" + given(p)
                + "||" + dob + "||||^^" + nz(p.getCity()) + "||" + nz(p.getPhone());
    }

    // 2) HL7 v2 message -> FHIR Patient JSON
    @PostMapping("/hl7-to-fhir")
    public Map<String, Object> hl7ToFhir(@RequestBody String hl7) {
        for (String line : hl7.split("\\R")) {
            if (!line.startsWith("PID|")) continue;

            String[] f = line.split("\\|", -1);          // f[n] is PID-n
            String id = field(f, 3).split("\\^")[0];       // PID-3: patient id
            String[] name = field(f, 5).split("\\^", -1);  // PID-5: family^given
            String dob = field(f, 7);                      // PID-7: yyyyMMdd
            String[] address = field(f, 11).split("\\^", -1); // PID-11: street^other^city
            String phone = field(f, 13);                   // PID-13: phone

            Map<String, Object> fhirName = new LinkedHashMap<>();
            fhirName.put("use", "official");
            fhirName.put("family", name[0]);
            fhirName.put("given", List.of(name.length > 1 ? name[1] : ""));

            Map<String, Object> fhir = new LinkedHashMap<>();
            fhir.put("resourceType", "Patient");
            fhir.put("id", id);
            fhir.put("name", List.of(fhirName));
            fhir.put("telecom", List.of(Map.of("system", "phone", "value", phone)));
            fhir.put("birthDate", dob.length() == 8
                    ? LocalDate.parse(dob, DateTimeFormatter.BASIC_ISO_DATE).toString() : null);
            fhir.put("address", List.of(Map.of("city", address.length > 2 ? address[2] : "")));
            return fhir;
        }
        throw new IllegalArgumentException("No PID segment found in the HL7 message");
    }


    // 3) Spring sends the HL7 message to Mirth and returns Mirth's answer
    @PostMapping("/patients/{id}/send-to-mirth")
    public String sendToMirth(@PathVariable Long id) {
        String hl7 = toHl7(id);
        return http.post()
                .uri("http://localhost:8082/")
                .contentType(MediaType.TEXT_PLAIN)
                .body(hl7)
                .retrieve()
                .body(String.class);
    }


    // 4) Mirth delivers the converted FHIR here (this plays the "hospital system")


    @PostMapping("/fhir/receive")
    public String receiveFhir(@RequestBody String fhir) {
        lastFhir = fhir;
        System.out.println("FHIR received: "+fhir);
        return fhir;
    }
    @GetMapping(value = "/fhir/last", produces = "application/json")
    public String lastFhir(){
        return lastFhir;
    }
    // small helpers
    private String field(String[] f, int n) {
        return n < f.length ? f[n] : "";
    }

    private String nz(String s) {
        return s == null ? "" : s;
    }

    private String given(Patient p) {
        return nz(p.getEnglishName()).trim().split("\\s+", 2)[0];
    }

    private String family(Patient p) {
        String[] parts = nz(p.getEnglishName()).trim().split("\\s+", 2);
        return parts.length > 1 ? parts[1] : "";
    }
}