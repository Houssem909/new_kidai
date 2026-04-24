package com.kidai.auth.scheduler;

import com.kidai.auth.repository.VerificationTokenRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Component
public class TokenCleanupScheduler {

    private static final Logger log = LoggerFactory.getLogger(TokenCleanupScheduler.class);

    private final VerificationTokenRepository tokenRepository;

    public TokenCleanupScheduler(VerificationTokenRepository tokenRepository) {
        this.tokenRepository = tokenRepository;
    }

    @Scheduled(fixedRate = 3_600_000)
    @Transactional
    public void cleanupExpiredTokens() {
        log.debug("Running token cleanup job...");
        tokenRepository.deleteExpiredAndUsedTokens(LocalDateTime.now());
        log.debug("Token cleanup complete.");
    }
}
