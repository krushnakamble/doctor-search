package com.doctorsearch.repository;

import com.doctorsearch.model.DoctorProfile;
import com.doctorsearch.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
import java.util.List;

public interface DoctorProfileRepository extends JpaRepository<DoctorProfile, Long> {
    Optional<DoctorProfile> findByUser(User user);
    List<DoctorProfile> findByIsPublishedTrue();
}
