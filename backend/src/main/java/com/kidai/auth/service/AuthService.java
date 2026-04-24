package com.kidai.auth.service;

import com.kidai.auth.dto.AuthDtos.*;
import com.kidai.auth.entity.User;
import com.kidai.auth.entity.VerificationToken;
import com.kidai.auth.entity.VerificationToken.TokenType;
import com.kidai.auth.exception.*;
import com.kidai.auth.repository.UserRepository;
import com.kidai.auth.repository.VerificationTokenRepository;
import com.kidai.auth.security.JwtService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private static final Logger log = LoggerFactory.getLogger(AuthService.class);

    private final UserRepository userRepository;
    private final VerificationTokenRepository tokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final UserDetailsService userDetailsService;
    private final EmailService emailService;

    @Value("${kidai.email.reset-expiry:1}")
    private int resetExpiryHours;

    public AuthService(UserRepository userRepository,
                       VerificationTokenRepository tokenRepository,
                       PasswordEncoder passwordEncoder,
                       JwtService jwtService,
                       AuthenticationManager authenticationManager,
                       UserDetailsService userDetailsService,
                       EmailService emailService) {
        this.userRepository = userRepository;
        this.tokenRepository = tokenRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.authenticationManager = authenticationManager;
        this.userDetailsService = userDetailsService;
        this.emailService = emailService;
    }

    // ==================== LOGIN ====================

    @Transactional(readOnly = true)
    public AuthResponse login(LoginRequest request) {
        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
            );
        } catch (BadCredentialsException e) {
            throw new InvalidCredentialsException("Invalid email or password");
        } catch (DisabledException e) {
            throw new AccountDisabledException("Account is disabled");
        }

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new InvalidCredentialsException("User not found"));

        UserDetails userDetails = userDetailsService.loadUserByUsername(user.getEmail());
        String accessToken  = jwtService.generateToken(userDetails);
        String refreshToken = jwtService.generateRefreshToken(userDetails);
        return AuthResponse.of(accessToken, refreshToken, mapToUserDto(user));
    }

    // ==================== FORGOT / RESET PASSWORD ====================

    @Transactional
    public MessageResponse forgotPassword(String email) {
        userRepository.findByEmail(email).ifPresent(user -> {
            tokenRepository.invalidateAllTokensForUser(user.getId(), TokenType.PASSWORD_RESET);
            VerificationToken token = VerificationToken.createPasswordReset(user, resetExpiryHours);
            tokenRepository.save(token);
            emailService.sendPasswordResetEmail(user.getEmail(), user.getEmail(), token.getToken());
        });
        return MessageResponse.success("If an account exists with that email, you will receive password reset instructions.");
    }

    @Transactional
    public MessageResponse validateResetToken(String token) {
        VerificationToken rt = tokenRepository
                .findByTokenAndTokenType(token, TokenType.PASSWORD_RESET)
                .orElseThrow(() -> new InvalidTokenException("Invalid password reset token"));
        if (!rt.isValid()) {
            if (rt.isExpired()) throw new TokenExpiredException("Password reset link has expired");
            throw new InvalidTokenException("This reset link has already been used");
        }
        return MessageResponse.success("Token is valid");
    }

    @Transactional
    public MessageResponse resetPassword(ResetPasswordRequest request) {
        if (!request.getPassword().equals(request.getConfirmPassword())) {
            throw new PasswordMismatchException("Passwords do not match");
        }
        VerificationToken rt = tokenRepository
                .findByTokenAndTokenType(request.getToken(), TokenType.PASSWORD_RESET)
                .orElseThrow(() -> new InvalidTokenException("Invalid password reset token"));
        if (!rt.isValid()) {
            if (rt.isExpired()) throw new TokenExpiredException("Password reset link has expired. Please request a new one.");
            throw new InvalidTokenException("This reset link has already been used");
        }
        User user = rt.getUser();
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        userRepository.save(user);
        rt.setUsed(true);
        tokenRepository.save(rt);
        emailService.sendPasswordChangedConfirmation(user.getEmail(), user.getEmail());
        log.info("Password reset for user: {}", user.getEmail());
        return MessageResponse.success("Password reset successfully. You can now log in with your new password.");
    }

    // ==================== ME ====================

    @Transactional(readOnly = true)
    public UserDto getCurrentUser(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UserNotFoundException("User not found"));
        return mapToUserDto(user);
    }

    private UserDto mapToUserDto(User user) {
        return UserDto.builder()
                .id(user.getId())
                .email(user.getEmail())
                .role(user.getRole() != null ? user.getRole() : "USER")
                .build();
    }
}