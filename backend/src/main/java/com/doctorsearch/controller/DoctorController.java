package com.doctorsearch.controller;

import com.doctorsearch.model.DoctorProfile;
import com.doctorsearch.model.User;
import com.doctorsearch.repository.DoctorProfileRepository;
import com.doctorsearch.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/doctors")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class DoctorController {

    @Autowired
    DoctorProfileRepository doctorProfileRepository;

    @Autowired
    UserRepository userRepository;

    @PostMapping("/profile/{userId}")
    public ResponseEntity<?> saveProfile(@PathVariable Long userId, @RequestBody DoctorProfile profileDetails) {
        User user = userRepository.findById(userId).orElseThrow();
        Optional<DoctorProfile> profileOptional = doctorProfileRepository.findByUser(user);
        
        DoctorProfile profile = profileOptional.orElse(new DoctorProfile());
        profile.setUser(user);
        profile.setSpecialization(profileDetails.getSpecialization());
        profile.setExperience(profileDetails.getExperience());
        profile.setHospital(profileDetails.getHospital());
        profile.setConsultationFee(profileDetails.getConsultationFee());
        profile.setBio(profileDetails.getBio());
        profile.setIsPublished(true);
        
        doctorProfileRepository.save(profile);
        return ResponseEntity.ok(Map.of("message", "Professional Java: Doctor profile saved in PostgreSQL"));
    }

    @DeleteMapping("/profile/{userId}")
    public ResponseEntity<?> deleteProfile(@PathVariable Long userId) {
        User user = userRepository.findById(userId).orElseThrow();
        Optional<DoctorProfile> profileOptional = doctorProfileRepository.findByUser(user);
        
        profileOptional.ifPresent(doctorProfileRepository::delete);
        return ResponseEntity.ok(Map.of("message", "Professional Java: Profile removed successfully"));
    }

    @GetMapping("/published")
    public List<DoctorProfile> getPublishedDoctors() {
        return doctorProfileRepository.findByIsPublishedTrue();
    }
}
