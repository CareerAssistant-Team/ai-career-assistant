
package com.careerassistant.auth.service;

import com.careerassistant.auth.dto.AuthResponse;
import com.careerassistant.auth.dto.LoginRequest;
import com.careerassistant.auth.dto.RegisterRequest;
import com.careerassistant.auth.entity.User;
import com.careerassistant.auth.entity.UserAuth;
import com.careerassistant.auth.repository.UserRepository;
import com.careerassistant.auth.repository.UserAuthRepository;
import com.careerassistant.auth.security.JwtService;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Locale;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final UserAuthRepository userAuthRepository;
    private final PasswordEncoder passwordEncoder;
    private final EmailVerificationService emailVerificationService;
    private final EmailService emailService;
    private final JwtService jwtService;

    @Value("${app.jwt.access-token-expiration:900}")
    private long accessTokenExpiration;

    public AuthService(
            UserRepository userRepository,
            UserAuthRepository userAuthRepository,
            PasswordEncoder passwordEncoder,
            EmailVerificationService emailVerificationService,
            EmailService emailService,
            JwtService jwtService) {

        this.userRepository = userRepository;
        this.userAuthRepository = userAuthRepository;
        this.passwordEncoder = passwordEncoder;
        this.emailVerificationService = emailVerificationService;
        this.emailService = emailService;
        this.jwtService = jwtService;
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {

        String email = request.email()
                .trim()
                .toLowerCase(Locale.ROOT);

        String username = request.username().trim();

        if (userRepository.existsByEmail(email)) {
            throw new IllegalArgumentException(
                    "Email is already registered"
            );
        }

        if (userRepository.existsByUsername(username)) {
            throw new IllegalArgumentException(
                    "Username is already taken"
            );
        }

        // Create user account.
        User user = new User();

        user.setFullName(request.fullName().trim());
        user.setUsername(username);
        user.setEmail(email);
        user.setEmailVerified(false);

        userRepository.save(user);

        // Create local authentication credentials.
        UserAuth userAuth = new UserAuth();

        userAuth.setUser(user);
        userAuth.setProvider("LOCAL");

        // Store BCrypt hash, never the original password.
        userAuth.setPasswordHash(
                passwordEncoder.encode(request.password())
        );

        userAuthRepository.save(userAuth);

        // Generate verification token and store its hash.
        String verificationToken =
                emailVerificationService.generateVerificationToken(user);

        // Send the original token to the user's email.
        emailService.sendVerificationEmail(
                user.getEmail(),
                verificationToken
        );

        // Registration does not issue an access token.
        // The user must verify their email and then log in.
        return new AuthResponse(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                "Registration successful. Please check your email to verify your account.",
                null,
                null,
                0
        );
    }

    @Transactional(readOnly = true)
    public AuthResponse login(LoginRequest request) {

        String identifier = request.identifier().trim();

        boolean isEmail = identifier.contains("@");

        User user = (isEmail
                ? userRepository.findByEmail(
                        identifier.toLowerCase(Locale.ROOT))
                : userRepository.findByUsername(identifier))
                .orElseThrow(() ->
                        new IllegalArgumentException("Invalid credentials")
                );

        // Check whether the account is active.
        if (!"ACTIVE".equals(user.getAccountStatus())) {
            throw new IllegalArgumentException("Invalid credentials");
        }

        // Require verified email.
        if (!user.isEmailVerified()) {
            throw new IllegalArgumentException(
                    "Please verify your email before logging in"
            );
        }

        // Find local authentication credentials.
        UserAuth userAuth = userAuthRepository
                .findByUser_IdAndProvider(user.getId(), "LOCAL")
                .orElseThrow(() ->
                        new IllegalArgumentException("Invalid credentials")
                );

        // Compare the submitted password with the BCrypt hash.
        boolean passwordMatches = passwordEncoder.matches(
                request.password(),
                userAuth.getPasswordHash()
        );

        if (!passwordMatches) {
            throw new IllegalArgumentException("Invalid credentials");
        }

        // Generate JWT only after successful authentication.
        String accessToken = jwtService.generateAccessToken(user);

        return new AuthResponse(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                "Login successful",
                accessToken,
                "Bearer",
                accessTokenExpiration
        );
    }
}
