package com.mokszen.backend.controller;

import com.mokszen.backend.dto.ApiResponse;
import com.mokszen.backend.dto.ContactRequest;
import com.mokszen.backend.service.ContactService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("${app.api.prefix}/contact")
@RequiredArgsConstructor
@Slf4j
public class ContactController {

    private final ContactService contactService;

    @PostMapping
    public ResponseEntity<ApiResponse> submitContact(@Valid @RequestBody ContactRequest request) {
        try {
            contactService.submit(request);
            return ResponseEntity.ok(ApiResponse.ok("Your message has been sent successfully."));
        } catch (Exception e) {
            log.error("Contact submission failed", e);
            return ResponseEntity.internalServerError()
                    .body(ApiResponse.fail("Something went wrong while sending your message. Please try again."));
        }
    }
}
