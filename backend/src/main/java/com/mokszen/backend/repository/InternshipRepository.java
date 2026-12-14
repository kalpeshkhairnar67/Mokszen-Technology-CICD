package com.mokszen.backend.repository;

import com.mokszen.backend.entity.InternshipRegistration;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.transaction.annotation.Transactional;
import java.util.Optional;

public interface InternshipRepository extends JpaRepository<InternshipRegistration, Long> {
    Optional<InternshipRegistration> findByEmail(String email);
    boolean existsByEmail(String email);

    @Modifying
    @Transactional
    @Query(value = "INSERT INTO internship_registrations (email, password, email_verified, payment_done, created_at) " +
                   "VALUES (:email, :password, false, false, NOW()) " +
                   "ON DUPLICATE KEY UPDATE password = :password", nativeQuery = true)
    void upsertPassword(@Param("email") String email, @Param("password") String password);
}
