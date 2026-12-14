package com.mokszen.backend.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "internship_registrations")
@Data
public class InternshipRegistration {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String email;

    // Personal
    private String fullName;
    private String mobile;
    private String city;
    private String dob;

    // Education
    private String college;
    private String degree;
    private String specialization;
    private String currentYear;
    private String graduationYear;
    private String cgpa;

    // Internship
    private String role;
    private String duration;
    private String mode;
    private String preferredStartDate;

    // Skills
    @Lob
    private String technicalSkills;
    private String programmingLanguages;
    private String frameworks;
    @Column(name = "`databases`")
    private String databases;
    private String tools;
    private String github;
    private String linkedin;
    private String portfolio;

    // Experience
    private String hasPreviousInternship;
    private String previousCompany;
    private String projectName;
    @Lob
    private String projectDescription;
    private String technologiesUsed;

    // Documents
    private String resumePath;
    private String portfolioLink;
    private String certificatePath;

    // Additional
    @Lob
    private String whyJoin;
    @Lob
    private String careerInterests;
    private String howHeard;
    private String expectedStartDate;

    // New form fields
    private String aadharNo;
    private String faculty;
    private String lastYear;
    private String prnNo;
    private String dept;
    private String hodTpoSubject;
    private String collegeLetterPath;

    // Legacy / auth
    private String year;   // kept for backward compat
    private String track;  // kept for backward compat
    private String address;
    private String password;
    private boolean emailVerified = false;
    private boolean paymentDone = false;

    private LocalDateTime createdAt = LocalDateTime.now();
}
