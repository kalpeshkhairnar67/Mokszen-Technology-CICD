package com.mokszen.backend.controller;

import com.mokszen.backend.dto.ApiResponse;
import com.mokszen.backend.service.CareerService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("${app.api.prefix}/career")
@RequiredArgsConstructor
@Slf4j
public class CareerController {

    private final CareerService careerService;

    /**
     * Single endpoint for both forms on the Career page. The frontend already
     * sends a FormData payload with an "applicationType" field set to either
     * STUDENT or PARTNER (see services/api.js submitCareerApplication), so we
     * branch on that and only read the fields relevant to each type.
     */
    @PostMapping(value = "/apply", consumes = "multipart/form-data")
    public ResponseEntity<ApiResponse> apply(
            @RequestParam("applicationType") String applicationType,

            // Student fields
            @RequestParam(required = false) String fullName,
            @RequestParam(required = false) String email,
            @RequestParam(required = false) String currentCity,
            @RequestParam(required = false) String college,
            @RequestParam(required = false) String degree,
            @RequestParam(required = false) String branch,
            @RequestParam(required = false) String yearOfPassing,
            @RequestParam(required = false) String preferredRole,
            @RequestParam(required = false) String skills,
            @RequestParam(required = false) String linkedinProfile,
            @RequestParam(required = false) String portfolioGithub,
            @RequestParam(required = false) MultipartFile resume,

            // Partner fields
            @RequestParam(required = false) String companyName,
            @RequestParam(required = false) String contactPerson,
            @RequestParam(required = false) String businessEmail,
            @RequestParam(required = false) String industry,
            @RequestParam(required = false) String companySize,
            @RequestParam(required = false) String requiredService,
            @RequestParam(required = false) String estimatedBudget,
            @RequestParam(required = false) String projectTimeline,
            @RequestParam(required = false) String country,
            @RequestParam(required = false) String projectDescription,
            @RequestParam(required = false) MultipartFile attachment,

            // Shared
            @RequestParam(required = false) String phone,
            @RequestParam(required = false) String message
    ) {
        try {
            if (!StringUtils.hasText(applicationType)) {
                return ResponseEntity.badRequest().body(ApiResponse.fail("applicationType is required"));
            }

            if ("STUDENT".equalsIgnoreCase(applicationType)) {
                careerService.submitStudent(
                        fullName, email, phone, currentCity, college, degree, branch,
                        yearOfPassing, preferredRole, skills, linkedinProfile, portfolioGithub,
                        message, resume
                );
                return ResponseEntity.ok(ApiResponse.ok("Application submitted successfully."));
            }

            if ("PARTNER".equalsIgnoreCase(applicationType)) {
                careerService.submitPartner(
                        companyName, contactPerson, businessEmail, phone, industry, companySize,
                        requiredService, estimatedBudget, projectTimeline, country,
                        projectDescription, message, attachment
                );
                return ResponseEntity.ok(ApiResponse.ok("Inquiry submitted successfully."));
            }

            return ResponseEntity.badRequest().body(ApiResponse.fail("Unknown applicationType: " + applicationType));

        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(ApiResponse.fail(e.getMessage()));
        } catch (Exception e) {
            log.error("Career application submission failed", e);
            return ResponseEntity.internalServerError()
                    .body(ApiResponse.fail("Something went wrong while submitting. Please try again."));
        }
    }
}
