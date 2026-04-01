package com.doctorsearch.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "doctor_profiles")
@Data
@NoArgsConstructor
public class DoctorProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false)
    private String specialization;

    private Integer experience;

    @Column(nullable = false)
    private String hospital;

    @Column(nullable = false)
    private Double consultationFee;

    @Column(columnDefinition = "TEXT")
    private String bio;

    private Boolean isPublished = false;
}
