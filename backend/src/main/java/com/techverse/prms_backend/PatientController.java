package com.techverse.prms_backend;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class PatientController {

    private final PatientRepository patients;
    private final TaskRepository tasks;

    public PatientController(PatientRepository patients, TaskRepository tasks) {
        this.patients = patients;
        this.tasks = tasks;
    }

    @PostMapping("/patients")
    public Patient addPatient(@RequestBody Patient p) {
        Patient saved = patients.save(p);

        Task task = new Task();
        task.setTitle("Evaluate patient");
        task.setRole("PRACTITIONER");
        task.setStatus("OPEN");
        task.setPatient(saved);
        tasks.save(task);

        return saved;
    }

    @GetMapping("/inbox")
    public List<Task> inbox(@RequestParam String role) {
        return tasks.findByRoleAndStatus(role, "OPEN");
    }

    @GetMapping("/patients")
    public List<Patient> allPatients() {
        return patients.findAll();
    }
}