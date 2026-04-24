package com.kidai.auth.entity;

import jakarta.persistence.*;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "verification_tokens")
public class VerificationToken {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String token;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TokenType tokenType;

    @Column(name = "expires_at", nullable = false)
    private LocalDateTime expiresAt;

    @Column(name = "used")
    private boolean used = false;

    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    public enum TokenType { EMAIL_VERIFICATION, PASSWORD_RESET }

    public VerificationToken() {}

    public boolean isExpired() { return LocalDateTime.now().isAfter(expiresAt); }
    public boolean isValid()   { return !used && !isExpired(); }

    public static VerificationToken createPasswordReset(User user, int hoursValid) {
        VerificationToken t = new VerificationToken();
        t.token = UUID.randomUUID().toString();
        t.user = user;
        t.tokenType = TokenType.PASSWORD_RESET;
        t.expiresAt = LocalDateTime.now().plusHours(hoursValid);
        return t;
    }

    // Getters
    public Long getId()              { return id; }
    public String getToken()         { return token; }
    public User getUser()            { return user; }
    public TokenType getTokenType()  { return tokenType; }
    public LocalDateTime getExpiresAt() { return expiresAt; }
    public boolean isUsed()          { return used; }
    public LocalDateTime getCreatedAt() { return createdAt; }

    // Setters
    public void setUsed(boolean used) { this.used = used; }
    public void setToken(String token) { this.token = token; }
    public void setUser(User user)     { this.user = user; }
}