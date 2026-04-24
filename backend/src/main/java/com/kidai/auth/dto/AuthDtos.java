package com.kidai.auth.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class AuthDtos {

    // ==================== REQUEST DTOs ====================

    public static class LoginRequest {
        @NotBlank(message = "Email is required")
        @Email(message = "Please provide a valid email address")
        private String email;
        @NotBlank(message = "Password is required")
        private String password;

        public LoginRequest() {}
        public String getEmail()    { return email; }
        public String getPassword() { return password; }
        public void setEmail(String e)    { this.email = e; }
        public void setPassword(String p) { this.password = p; }
    }

    public static class ForgotPasswordRequest {
        @NotBlank(message = "Email is required")
        @Email(message = "Please provide a valid email address")
        private String email;
        public ForgotPasswordRequest() {}
        public String getEmail() { return email; }
        public void setEmail(String e) { this.email = e; }
    }

    public static class ResetPasswordRequest {
        @NotBlank(message = "Token is required")
        private String token;
        @NotBlank(message = "Password is required")
        @Size(min = 8, message = "Password must be at least 8 characters")
        private String password;
        @NotBlank(message = "Password confirmation is required")
        private String confirmPassword;

        public ResetPasswordRequest() {}
        public String getToken()          { return token; }
        public String getPassword()       { return password; }
        public String getConfirmPassword(){ return confirmPassword; }
        public void setToken(String v)          { this.token = v; }
        public void setPassword(String v)       { this.password = v; }
        public void setConfirmPassword(String v){ this.confirmPassword = v; }
    }

    // ==================== RESPONSE DTOs ====================

    public static class AuthResponse {
        private String accessToken, refreshToken, tokenType;
        private UserDto user;

        public AuthResponse() {}
        private AuthResponse(String at, String rt, UserDto u) {
            this.accessToken = at; this.refreshToken = rt; this.tokenType = "Bearer"; this.user = u;
        }
        public static AuthResponse of(String at, String rt, UserDto u) { return new AuthResponse(at, rt, u); }
        public String getAccessToken()  { return accessToken; }
        public String getRefreshToken() { return refreshToken; }
        public String getTokenType()    { return tokenType; }
        public UserDto getUser()        { return user; }
    }

    public static class UserDto {
        private String id;
        private String email, role;

        public UserDto() {}

        public static Builder builder() { return new Builder(); }
        public static class Builder {
            private String id, email, role;
            public Builder id(String v)            { this.id = v; return this; }
            public Builder email(String v)         { this.email = v; return this; }
            public Builder role(String v)          { this.role = v; return this; }
            public UserDto build() {
                UserDto d = new UserDto();
                d.id = id; d.email = email; d.role = role;
                return d;
            }
        }

        public String getId()              { return id; }
        public String getEmail()         { return email; }
        public String getRole()          { return role; }
    }

    public static class MessageResponse {
        private boolean success;
        private String message;

        public MessageResponse() {}
        public MessageResponse(boolean success, String message) { this.success = success; this.message = message; }
        public static MessageResponse success(String msg) { return new MessageResponse(true, msg); }
        public static MessageResponse error(String msg)   { return new MessageResponse(false, msg); }
        public boolean isSuccess()  { return success; }
        public String getMessage()  { return message; }
    }

    public static class ErrorResponse {
        private int status;
        private String error, message;
        private long timestamp;

        public ErrorResponse() {}
        private ErrorResponse(int s, String e, String m) {
            this.status = s; this.error = e; this.message = m; this.timestamp = System.currentTimeMillis();
        }
        public static ErrorResponse of(int s, String e, String m) { return new ErrorResponse(s, e, m); }
        public int getStatus()      { return status; }
        public String getError()    { return error; }
        public String getMessage()  { return message; }
        public long getTimestamp()  { return timestamp; }
    }
}