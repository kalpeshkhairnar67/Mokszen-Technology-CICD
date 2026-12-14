package com.mokszen.backend.service;

import com.mokszen.backend.dto.ContactRequest;
import com.mokszen.backend.entity.ContactMessage;
import com.mokszen.backend.repository.ContactMessageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

@Service
@RequiredArgsConstructor
public class ContactService {

    private final ContactMessageRepository contactMessageRepository;
    private final EmailService emailService;

    @Transactional
    public ContactMessage submit(ContactRequest req) {
        ContactMessage entity = ContactMessage.builder()
                .name(req.getName())
                .email(req.getEmail())
                .phone(req.getPhone())
                .company(req.getCompany())
                .serviceInterested(req.getServiceInterested())
                .message(req.getMessage())
                .build();

        ContactMessage saved = contactMessageRepository.save(entity);

        // Notify admin
        emailService.send(
                emailService.getAdminAddress(),
                "New Contact Form Submission - " + saved.getName(),
                buildAdminEmail(saved)
        );

        // Confirm to the user
        if (StringUtils.hasText(saved.getEmail())) {
            emailService.send(
                    saved.getEmail(),
                    "We've received your message - MoksZen Technology",
                    buildUserEmail(saved)
            );
        }

        return saved;
    }

    private String buildAdminEmail(ContactMessage c) {
        return "<div style='font-family:Arial,sans-serif;font-size:15px;color:#0a1420'>"
                + "<h2 style='color:#3b82f6'>New Contact Form Submission</h2>"
                + "<table cellpadding='6' style='border-collapse:collapse'>"
                + row("Name", c.getName())
                + row("Email", c.getEmail())
                + row("Phone", c.getPhone())
                + row("Company", c.getCompany())
                + row("Service Interested", c.getServiceInterested())
                + "</table>"
                + "<p><strong>Message:</strong><br/>" + safe(c.getMessage()) + "</p>"
                + "</div>";
    }

    private String buildUserEmail(ContactMessage c) {
        return "<div style='font-family:Arial,sans-serif;font-size:15px;color:#0a1420'>"
                + "<h2 style='color:#3b82f6'>Thanks for reaching out, " + safe(c.getName()) + "!</h2>"
                + "<p>We've received your message and our team will get back to you within 24 hours.</p>"
                + "<p style='color:#555'><em>\"" + safe(c.getMessage()) + "\"</em></p>"
                + "<p>— Team MoksZen Technology</p>"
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
