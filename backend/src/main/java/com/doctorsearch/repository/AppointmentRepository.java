package com.doctorsearch.repository;

import com.doctorsearch.model.Appointment;
import com.doctorsearch.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    List<Appointment> findByPatientOrderByAppointmentTimeDesc(User patient);
    List<Appointment> findByDoctorOrderByAppointmentTimeDesc(User doctor);
}
