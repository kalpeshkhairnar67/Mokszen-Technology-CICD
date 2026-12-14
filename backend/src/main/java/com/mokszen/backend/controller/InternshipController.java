package com.mokszen.backend.controller;

import com.mokszen.backend.dto.ApiResponse;
import com.mokszen.backend.dto.InternshipDto;
import com.mokszen.backend.service.InternshipService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.Map;

@RestController
@RequestMapping("/api/internship")
@RequiredArgsConstructor
public class InternshipController {

    private final InternshipService service;

    @PostMapping("/send-otp")
    public ResponseEntity<ApiResponse> sendOtp(@RequestBody InternshipDto.EmailRequest req) {
        service.sendOtp(req.getEmail());
        return ResponseEntity.ok(ApiResponse.ok("OTP sent to " + req.getEmail()));
    }

    @PostMapping("/verify-otp")
    public ResponseEntity<ApiResponse> verifyOtp(@RequestBody InternshipDto.OtpRequest req) {
        service.verifyOtp(req.getEmail(), req.getOtp());
        return ResponseEntity.ok(ApiResponse.ok("Email verified successfully."));
    }

    @PostMapping(value = "/register", consumes = "multipart/form-data")
    public ResponseEntity<ApiResponse> register(
            @RequestParam String email,
            @RequestParam String fullName,
            @RequestParam String mobile,
            @RequestParam(required = false) String address,
            @RequestParam(required = false) String dob,
            @RequestParam(required = false) String aadharNo,
            @RequestParam(required = false) String college,
            @RequestParam(required = false) String faculty,
            @RequestParam(required = false) String year,
            @RequestParam(required = false) String lastYear,
            @RequestParam(required = false) String prnNo,
            @RequestParam(required = false) String dept,
            @RequestParam(required = false) String hodTpoSubject,
            @RequestParam(required = false) String role,
            @RequestParam(required = false) String duration,
            @RequestParam(required = false) String mode,
            @RequestParam(required = false) MultipartFile collegeLetter
    ) {
        InternshipDto.RegisterRequest req = new InternshipDto.RegisterRequest();
        req.setEmail(email); req.setFullName(fullName); req.setMobile(mobile);
        req.setAddress(address); req.setDob(dob); req.setAadharNo(aadharNo);
        req.setCollege(college); req.setFaculty(faculty); req.setYear(year);
        req.setLastYear(lastYear); req.setPrnNo(prnNo); req.setDept(dept);
        req.setHodTpoSubject(hodTpoSubject);
        req.setRole(role); req.setDuration(duration); req.setMode(mode);
        req.setTrack(role);
        service.register(req, collegeLetter);
        return ResponseEntity.ok(ApiResponse.ok("Registration details saved."));
    }

    @PostMapping("/create-payment")
    public ResponseEntity<Map<String, String>> createPayment(@RequestBody InternshipDto.PaymentRequest req) {
        Map<String, String> data = service.createPayment(req.getEmail(), req.getTrack());
        return ResponseEntity.ok(data);
    }

    @PostMapping("/confirm-payment")
    public ResponseEntity<ApiResponse> confirmPayment(@RequestBody InternshipDto.ConfirmPaymentRequest req) {
        service.confirmPayment(
            req.getEmail(),
            req.getRazorpayOrderId(),
            req.getRazorpayPaymentId(),
            req.getRazorpaySignature()
        );
        return ResponseEntity.ok(ApiResponse.ok("Payment confirmed. Login credentials sent to your email."));
    }

    @PostMapping("/set-password")
    public ResponseEntity<ApiResponse> setPassword(@RequestBody InternshipDto.SetPasswordRequest req) {
        service.setPassword(req.getEmail(), req.getPassword());
        return ResponseEntity.ok(ApiResponse.ok("Password set successfully."));
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse> login(@RequestBody InternshipDto.LoginRequest req) {
        service.login(req.getEmail(), req.getPassword());
        return ResponseEntity.ok(ApiResponse.ok("Login successful."));
    }
}
