package com.mokszen.backend.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "career_applications")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CareerApplication {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** STUDENT or PARTNER */
    @Column(name = "application_type", nullable = false, length = 20)
    private String applicationType;

    // ---------- Shared / Student fields ----------
    @Column(name = "full_name", length = 150)
    private String fullName;

    @Column(length = 150)
    private String email;

    @Column(length = 20)
    private String phone;

    @Column(name = "current_city", length = 150)
    private String currentCity;

    @Column(length = 200)
    private String college;

    @Column(length = 100)
    private String degree;

    @Column(length = 100)
    private String branch;

    @Column(name = "year_of_passing", length = 10)
    private String yearOfPassing;

    @Column(name = "preferred_role", length = 150)
    private String preferredRole;

    @Column(length = 255)
    private String skills;

    @Column(name = "linkedin_profile", length = 255)
    private String linkedinProfile;

    @Column(name = "portfolio_github", length = 255)
    private String portfolioGithub;

    // ---------- Partner fields ----------
    @Column(name = "company_name", length = 200)
    private String companyName;

    @Column(name = "contact_person", length = 150)
    private String contactPerson;

    @Column(name = "business_email", length = 150)
    private String businessEmail;

    @Column(length = 100)
    private String industry;

    @Column(name = "company_size", length = 50)
    private String companySize;

    @Column(name = "required_service", length = 150)
    private String requiredService;

    @Column(name = "estimated_budget", length = 100)
    private String estimatedBudget;

    @Column(name = "project_timeline", length = 100)
    private String projectTimeline;

    @Column(length = 100)
    private String country;

    @Lob
    @Column(name = "project_description", columnDefinition = "TEXT")
    private String projectDescription;

    // ---------- Common ----------
    @Lob
    @Column(columnDefinition = "TEXT")
    private String message;

    // ---------- File stored directly in the database (not a URL/path) ----------
    @Column(name = "file_name")
    private String fileName;

    @Column(name = "file_type")
    private String fileType;

    @Lob
    @Column(name = "file_data", columnDefinition = "LONGBLOB")
    private byte[] fileData;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }
}
