package com.mokszen.backend.service;

import com.mokszen.backend.dto.InternshipDto;
import com.mokszen.backend.entity.InternshipRegistration;
import com.mokszen.backend.repository.InternshipRepository;
import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import com.razorpay.RazorpayException;
import lombok.RequiredArgsConstructor;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.security.SecureRandom;
import java.time.LocalDateTime;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
@RequiredArgsConstructor
public class InternshipService {

    @Value("${razorpay.key-id}")
    private String razorpayKeyId;

    @Value("${razorpay.key-secret}")
    private String razorpayKeySecret;

    @Value("${app.mail.internship-admin-address}")
    private String internshipAdminEmail;

    private final InternshipRepository repo;
    private final EmailService emailService;

    // OTP store: email -> [otp, expiry]
    private final Map<String, OtpEntry> otpStore = new ConcurrentHashMap<>();

    private record OtpEntry(String otp, LocalDateTime expiry) {}

    // ── Send OTP ──────────────────────────────────────────────────────────────

    public void sendOtp(String email) {
        String otp = String.format("%06d", new SecureRandom().nextInt(1_000_000));
        otpStore.put(email, new OtpEntry(otp, LocalDateTime.now().plusMinutes(10)));

        String html = """
            <div style="font-family:sans-serif;max-width:480px;margin:auto">
              <h2 style="color:#4f46e5">MoksZen Internship – Email Verification</h2>
              <p>Your one-time verification code is:</p>
              <div style="font-size:36px;font-weight:bold;letter-spacing:8px;color:#4f46e5;margin:20px 0">%s</div>
              <p style="color:#666">This code expires in <strong>10 minutes</strong>.</p>
            </div>
            """.formatted(otp);

        emailService.send(email, "Your MoksZen OTP: " + otp, html);
    }

    // ── Verify OTP ────────────────────────────────────────────────────────────

    public void verifyOtp(String email, String otp) {
        OtpEntry entry = otpStore.get(email);
        if (entry == null || !entry.otp().equals(otp))
            throw new IllegalArgumentException("Invalid OTP.");
        if (LocalDateTime.now().isAfter(entry.expiry()))
            throw new IllegalArgumentException("OTP has expired. Please request a new one.");
        otpStore.remove(email);
    }

    // ── Set Password ──────────────────────────────────────────────────────────

    public void setPassword(String email, String password) {
        repo.upsertPassword(email, password);
    }

    // ── Register ──────────────────────────────────────────────────────────────

    public void register(InternshipDto.RegisterRequest req, MultipartFile collegeLetter) {
        InternshipRegistration reg = repo.findByEmail(req.getEmail())
                .orElse(new InternshipRegistration());

        reg.setEmail(req.getEmail());
        reg.setFullName(req.getFullName());
        reg.setMobile(req.getMobile());
        reg.setAddress(req.getAddress());
        reg.setDob(req.getDob());
        reg.setAadharNo(req.getAadharNo());
        reg.setCollege(req.getCollege());
        reg.setFaculty(req.getFaculty());
        reg.setYear(req.getYear());
        reg.setLastYear(req.getLastYear());
        reg.setPrnNo(req.getPrnNo());
        reg.setDept(req.getDept());
        reg.setHodTpoSubject(req.getHodTpoSubject());
        reg.setRole(req.getRole());
        reg.setDuration(req.getDuration());
        reg.setMode(req.getMode());
        reg.setTrack(req.getRole());
        reg.setEmailVerified(true);

        if (collegeLetter != null && !collegeLetter.isEmpty()) {
            reg.setCollegeLetterPath(saveFile(collegeLetter, "college-letters"));
        }
        repo.save(reg);
    }

    private String saveFile(MultipartFile file, String folder) {
        try {
            Path dir = Paths.get("uploads", folder);
            Files.createDirectories(dir);
            String filename = UUID.randomUUID() + "_" + file.getOriginalFilename();
            Files.copy(file.getInputStream(), dir.resolve(filename));
            return dir.resolve(filename).toString();
        } catch (IOException e) {
            throw new IllegalArgumentException("File upload failed: " + e.getMessage());
        }
    }

    // ── Create Payment ────────────────────────────────────────────────────────

    public Map<String, String> createPayment(String email, String track) {
        try {
            RazorpayClient client = new RazorpayClient(razorpayKeyId, razorpayKeySecret);
            JSONObject options = new JSONObject();
            options.put("amount", 500000);         // paise: ₹5,000
            options.put("currency", "INR");
            options.put("receipt", "rcpt_" + email.hashCode());
            options.put("payment_capture", 1);
            Order order = client.orders.create(options);
            return Map.of(
                "orderId", order.get("id").toString(),
                "amount",  order.get("amount").toString(),
                "currency", order.get("currency").toString(),
                "key", razorpayKeyId
            );
        } catch (RazorpayException e) {
            throw new IllegalArgumentException("Payment initiation failed: " + e.getMessage());
        }
    }

    // ── Confirm Payment ───────────────────────────────────────────────────────

    public void confirmPayment(String email, String orderId, String paymentId, String signature) {
        verifySignature(orderId, paymentId, signature);

        InternshipRegistration reg = repo.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("Registration not found for this email."));

        reg.setPaymentDone(true);
        repo.save(reg);

        sendWelcomeEmail(reg);
        notifyAdmin(reg, paymentId);
    }

    private void verifySignature(String orderId, String paymentId, String signature) {
        try {
            String payload = orderId + "|" + paymentId;
            Mac mac = Mac.getInstance("HmacSHA256");
            mac.init(new SecretKeySpec(razorpayKeySecret.getBytes(), "HmacSHA256"));
            byte[] hash = mac.doFinal(payload.getBytes());
            StringBuilder sb = new StringBuilder();
            for (byte b : hash) sb.append(String.format("%02x", b));
            String generated = sb.toString();
            if (!generated.equals(signature))
                throw new IllegalArgumentException("Payment verification failed. Invalid signature.");
        } catch (IllegalArgumentException e) {
            throw e;
        } catch (Exception e) {
            throw new IllegalArgumentException("Signature verification error: " + e.getMessage());
        }
    }

    // ── Login ─────────────────────────────────────────────────────────────────

    public void login(String email, String password) {
        InternshipRegistration reg = repo.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("No account found with this email."));
        if (!password.equals(reg.getPassword()))
            throw new IllegalArgumentException("Incorrect password.");
    }

    // ── Helpers ───────────────────────────────────────────────────────────────

    private void sendWelcomeEmail(InternshipRegistration reg) {
        String html = """
            <div style="font-family:sans-serif;max-width:520px;margin:auto">
              <h2 style="color:#4f46e5">Welcome to MoksZen Internship Program! 🎉</h2>
              <p>Hi <strong>%s</strong>,</p>
              <p>Your registration is confirmed. You can now log in using your email and the password you set during registration.</p>
              <p style="color:#666;font-size:13px">Track: <strong>%s</strong></p>
              <p>Best regards,<br><strong>MoksZen Technology Team</strong></p>
            </div>
            """.formatted(reg.getFullName(), reg.getTrack());

        emailService.send(reg.getEmail(), "MoksZen Internship – Registration Confirmed", html);
    }

    private void notifyAdmin(InternshipRegistration reg, String paymentId) {
        String html = """
            <div style="font-family:sans-serif;max-width:520px;margin:auto">
              <h3 style="color:#4f46e5">New Internship Registration</h3>
              <table style="border-collapse:collapse;width:100%%">
                <tr><td style="padding:6px;font-weight:bold">Name</td><td style="padding:6px">%s</td></tr>
                <tr><td style="padding:6px;font-weight:bold">Email</td><td style="padding:6px">%s</td></tr>
                <tr><td style="padding:6px;font-weight:bold">Mobile</td><td style="padding:6px">%s</td></tr>
                <tr><td style="padding:6px;font-weight:bold">College</td><td style="padding:6px">%s</td></tr>
                <tr><td style="padding:6px;font-weight:bold">Year</td><td style="padding:6px">%s</td></tr>
                <tr><td style="padding:6px;font-weight:bold">Track</td><td style="padding:6px">%s</td></tr>
                <tr><td style="padding:6px;font-weight:bold">Payment ID</td><td style="padding:6px">%s</td></tr>
              </table>
            </div>
            """.formatted(reg.getFullName(), reg.getEmail(), reg.getMobile(),
                reg.getCollege(), reg.getYear(), reg.getTrack(), paymentId);

        emailService.send(internshipAdminEmail, "New Internship Registration – " + reg.getFullName(), html);
    }
}
