package com.hospital.hospital;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import static org.junit.jupiter.api.Assertions.assertNotNull;

import com.hospital.hospital.entity.Patient;
import com.hospital.hospital.entity.Doctor;
import com.hospital.hospital.entity.Appointment;
import com.hospital.hospital.services.PatientService;
import com.hospital.hospital.services.DoctorService;
import com.hospital.hospital.services.AppointmentService;
import java.time.LocalDate;

@SpringBootTest
class HospitalApplicationTests {

    @Autowired
    private PatientService patientService;

    @Autowired
    private DoctorService doctorService;

    @Autowired
    private AppointmentService appointmentService;

    @Test
    void contextLoads() {
    }

    @Test
    void crudOperationsShouldWork() {
        // patient
        Patient p = new Patient(null, "Alice", 30, "flu");
        p = patientService.savePatient(p);
        assertNotNull(p.getId());

        // doctor
        Doctor d = new Doctor(null, "Dr. Bob", "cardiology");
        d = doctorService.saveDoctor(d);
        assertNotNull(d.getId());

        // appointment
        Appointment a = new Appointment();
        a.setPatient(p);
        a.setDoctor(d);
        a.setAppointmentDate(LocalDate.now());
        a = appointmentService.saveAppointment(a);
        assertNotNull(a.getId());

        // cleanup
        appointmentService.deleteAppointment(a.getId());
        doctorService.deleteDoctor(d.getId());
        patientService.deletePatient(p.getId());
    }

}
