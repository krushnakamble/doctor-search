package com.doctorsearch.controller;

import com.doctorsearch.model.Appointment;
import com.doctorsearch.model.User;
import com.doctorsearch.repository.AppointmentRepository;
import com.doctorsearch.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class AppointmentController {

    @Autowired
    AppointmentRepository appointmentRepository;

    @Autowired
    UserRepository userRepository;

    @PostMapping("/book")
    public ResponseEntity<?> bookAppointment(@RequestBody Map<String, Object> request) {
        Long patientId = Long.valueOf(request.get("patientId").toString());
        Long doctorId = Long.valueOf(request.get("doctorId").toString());
        String dateStr = request.get("date").toString();
        String timeStr = request.get("time").toString();

        User patient = userRepository.findById(patientId).orElseThrow();
        User doctor = userRepository.findById(doctorId).orElseThrow();

        Appointment appointment = new Appointment();
        appointment.setPatient(patient);
        appointment.setDoctor(doctor);
        appointment.setStatus("CONFIRMED");
        appointment.setType("In-Person");
        appointment.setAppointmentTime(LocalDateTime.now().plusDays(1)); // Simplified for demo
        
        appointmentRepository.save(appointment);

        return ResponseEntity.ok(Map.of("message", "Appointment successfully booked in the database!"));
    }

    @GetMapping("/patient/{id}")
    public List<Appointment> getPatientAppointments(@PathVariable Long id) {
        User patient = userRepository.findById(id).orElseThrow();
        return appointmentRepository.findByPatientOrderByAppointmentTimeDesc(patient);
    }
}
