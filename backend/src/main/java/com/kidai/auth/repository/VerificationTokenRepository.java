package com.kidai.auth.repository;

import com.kidai.auth.entity.VerificationToken;
import com.kidai.auth.entity.VerificationToken.TokenType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.Optional;

@Repository
public interface VerificationTokenRepository extends JpaRepository<VerificationToken, Long> {

    Optional<VerificationToken> findByTokenAndTokenType(String token, TokenType tokenType);

    @Modifying
    @Query("UPDATE VerificationToken v SET v.used = true WHERE v.user.id = :userId AND v.tokenType = :tokenType")
    void invalidateAllTokensForUser(String userId, TokenType tokenType);

    @Modifying
    @Query("DELETE FROM VerificationToken v WHERE v.expiresAt < :now OR v.used = true")
    void deleteExpiredAndUsedTokens(LocalDateTime now);
}