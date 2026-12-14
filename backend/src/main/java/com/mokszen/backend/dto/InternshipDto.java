package com.mokszen.backend.dto;

import lombok.Data;

public class InternshipDto {

    @Data
    public static class EmailRequest {
        private String email;
    }

    @Data
    public static class OtpRequest {
        private String email;
        private String otp;
    }

    @Data
    public static class RegisterRequest {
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
        private String technicalSkills;
        private String programmingLanguages;
        private String frameworks;
        private String databases;
        private String tools;
        private String github;
        private String linkedin;
        private String portfolio;
        // Experience
        private String hasPreviousInternship;
        private String previousCompany;
        private String projectName;
        private String projectDescription;
        private String technologiesUsed;
        // Documents
        private String portfolioLink;
        // Additional
        private String whyJoin;
        private String careerInterests;
        private String howHeard;
        private String expectedStartDate;
        // Legacy
        private String year;
        private String track;
        private String address;
        // New fields
        private String aadharNo;
        private String faculty;
        private String lastYear;
        private String prnNo;
        private String dept;
        private String hodTpoSubject;
    }

    @Data
    public static class PaymentRequest {
        private String email;
        private String track;
    }

    @Data
    public static class ConfirmPaymentRequest {
        private String email;
        private String razorpayOrderId;
        private String razorpayPaymentId;
        private String razorpaySignature;
    }

    @Data
    public static class LoginRequest {
        private String email;
        private String password;
    }

    @Data
    public static class SetPasswordRequest {
        private String email;
        private String password;
    }
}
