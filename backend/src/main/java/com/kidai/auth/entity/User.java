package com.kidai.auth.entity;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "users")
public class User {

    @Id
    @Column(name = "id")
    private String id;

    @Column(unique = true, nullable = false)
    private String email;

    @Column(nullable = false)
    private String password;

    @Column(name = "role")
    private String role;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    // Additional fields mapped from educom_db
    @Column(name = "latest_exercise")
    private String latestExercise;

    @Column(name = "user_authentication_id")
    private String userAuthenticationId;

    @Column(name = "refreshToken")
    private String refreshToken;

    @Column(name = "userProfileId")
    private String userProfileId;

    @Column(name = "userSessionId")
    private String userSessionId;

    @Column(name = "activeMembershipId")
    private String activeMembershipId;

    @Column(name = "schoolId")
    private String schoolId;

    public User() {}

    private User(Builder b) {
        this.id = b.id; this.email = b.email; this.password = b.password;
        this.role = b.role;
    }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private String id, email, password, role;
        public Builder id(String v)            { this.id = v; return this; }
        public Builder email(String v)         { this.email = v; return this; }
        public Builder password(String v)      { this.password = v; return this; }
        public Builder role(String v)          { this.role = v; return this; }
        public User build()                    { return new User(this); }
    }

    // Getters
    public String getId()              { return id; }
    public String getEmail()         { return email; }
    public String getPassword()      { return password; }
    public String getRole()            { return role; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }

    // Setters
    public void setId(String id)                   { this.id = id; }
    public void setEmail(String email)             { this.email = email; }
    public void setPassword(String password)       { this.password = password; }
    public void setRole(String role)               { this.role = role; }
}