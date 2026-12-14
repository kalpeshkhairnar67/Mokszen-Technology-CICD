package com.mokszen.backend.service;

import com.mokszen.backend.entity.CareerApplication;
import com.mokszen.backend.repository.CareerApplicationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

@Service
@RequiredArgsConstructor
public class CareerService {

    private static final long MAX_FILE_BYTES = 10L * 1024 * 1024; // 10MB

    private final CareerApplicationRepository careerApplicationRepository;
    private final EmailService emailService;

    @Transactional
    public CareerApplication submitStudent(
            String fullName, String email, String phone, String currentCity,
            String college, String degree, String branch, String yearOfPassing,
            String preferredRole, String skills, String linkedinProfile,
            String portfolioGithub, String message, MultipartFile resume
    ) throws IOException {

        CareerApplication.CareerApplicationBuilder b = CareerApplication.builder()
                .applicationType("STUDENT")
                .fullName(fullName)
                .email(email)
                .phone(phone)
                .currentCity(currentCity)
                .college(college)
                .degree(degree)
                .branch(branch)
                .yearOfPassing(yearOfPassing)
                .preferredRole(preferredRole)
                .skills(skills)
                .linkedinProfile(linkedinProfile)
                .portfolioGithub(portfolioGithub)
                .message(message);

        attachFile(b, resume);

        CareerApplication saved = careerApplicationRepository.save(b.build());

        emailService.send(
                emailService.getAdminAddress(),
                "New Student Application - " + saved.getFullName(),
                buildAdminStudentEmail(saved)
        );

        if (StringUtils.hasText(saved.getEmail())) {
            emailService.send(
                    saved.getEmail(),
                    "Application Received - MoksZen Technology",
                    "<div style='font-family:Arial,sans-serif;font-size:15px;color:#0a1420'>"
                            + "<h2 style='color:#22c55e'>Thanks for applying, " + safe(saved.getFullName()) + "!</h2>"
                            + "<p>We've received your application for <strong>" + safe(saved.getPreferredRole()) + "</strong>. "
                            + "Our talent team will reach out within 5 business days.</p>"
                            + "<p>— Team MoksZen Technology</p></div>"
            );
        }

        return saved;
    }

    @Transactional
    public CareerApplication submitPartner(
            String companyName, String contactPerson, String businessEmail, String phone,
            String industry, String companySize, String requiredService, String estimatedBudget,
            String projectTimeline, String country, String projectDescription, String message,
            MultipartFile attachment
    ) throws IOException {

        CareerApplication.CareerApplicationBuilder b = CareerApplication.builder()
                .applicationType("PARTNER")
                .companyName(companyName)
                .contactPerson(contactPerson)
                .businessEmail(businessEmail)
                .phone(phone)
                .industry(industry)
                .companySize(companySize)
                .requiredService(requiredService)
                .estimatedBudget(estimatedBudget)
                .projectTimeline(projectTimeline)
                .country(country)
                .projectDescription(projectDescription)
                .message(message);

        attachFile(b, attachment);

        CareerApplication saved = careerApplicationRepository.save(b.build());

        emailService.send(
                emailService.getAdminAddress(),
                "New Partnership Inquiry - " + saved.getCompanyName(),
                buildAdminPartnerEmail(saved)
        );

        if (StringUtils.hasText(saved.getBusinessEmail())) {
            emailService.send(
                    saved.getBusinessEmail(),
                    "Inquiry Received - MoksZen Technology",
                    "<div style='font-family:Arial,sans-serif;font-size:15px;color:#0a1420'>"
                            + "<h2 style='color:#3b82f6'>Thanks for reaching out, " + safe(saved.getContactPerson()) + "!</h2>"
                            + "<p>We've received your partnership inquiry for <strong>" + safe(saved.getCompanyName()) + "</strong>. "
                            + "Our partnerships team will reach out to schedule a meeting shortly.</p>"
                            + "<p>— Team MoksZen Technology</p></div>"
            );
        }

        return saved;
    }

    private void attachFile(CareerApplication.CareerApplicationBuilder b, MultipartFile file) throws IOException {
        if (file != null && !file.isEmpty()) {
            if (file.getSize() > MAX_FILE_BYTES) {
                throw new IllegalArgumentException("File must be smaller than 10MB");
            }
            b.fileName(file.getOriginalFilename())
             .fileType(file.getContentType())
             .fileData(file.getBytes());
        }
    }

    private String buildAdminStudentEmail(CareerApplication c) {
        return "<div style='font-family:Arial,sans-serif;font-size:15px;color:#0a1420'>"
                + "<h2 style='color:#22c55e'>New Student / Fresher Application</h2>"
                + "<table cellpadding='6' style='border-collapse:collapse'>"
                + row("Full Name", c.getFullName())
                + row("Email", c.getEmail())
                + row("Phone", c.getPhone())
                + row("Current City", c.getCurrentCity())
                + row("College", c.getCollege())
                + row("Degree", c.getDegree())
                + row("Branch", c.getBranch())
                + row("Year of Passing", c.getYearOfPassing())
                + row("Preferred Role", c.getPreferredRole())
                + row("Skills", c.getSkills())
                + row("LinkedIn", c.getLinkedinProfile())
                + row("Portfolio/GitHub", c.getPortfolioGithub())
                + row("Resume Attached", c.getFileName() != null ? c.getFileName() : "No")
                + "</table>"
                + "<p><strong>Message:</strong><br/>" + safe(c.getMessage()) + "</p>"
                + "</div>";
    }

    private String buildAdminPartnerEmail(CareerApplication c) {
        return "<div style='font-family:Arial,sans-serif;font-size:15px;color:#0a1420'>"
                + "<h2 style='color:#3b82f6'>New Business Partnership Inquiry</h2>"
                + "<table cellpadding='6' style='border-collapse:collapse'>"
                + row("Company Name", c.getCompanyName())
                + row("Contact Person", c.getContactPerson())
                + row("Business Email", c.getBusinessEmail())
                + row("Phone", c.getPhone())
                + row("Industry", c.getIndustry())
                + row("Company Size", c.getCompanySize())
                + row("Required Service", c.getRequiredService())
                + row("Estimated Budget", c.getEstimatedBudget())
                + row("Project Timeline", c.getProjectTimeline())
                + row("Country", c.getCountry())
                + row("Attachment", c.getFileName() != null ? c.getFileName() : "No")
                + "</table>"
                + "<p><strong>Project Description:</strong><br/>" + safe(c.getProjectDescription()) + "</p>"
                + "<p><strong>Message:</strong><br/>" + safe(c.getMessage()) + "</p>"
                + "</div>";
    }

    private String row(String label, String value) {
        return "<tr><td style='color:#666;padding-right:10px'><strong>" + label + "</strong></td><td>"
                + (StringUtils.hasText(value) ? safe(value) : "-") + "</td></tr>";
    }

    private String safe(String value) {
        if (value == null) return "";
        return value.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;");
    }
}
