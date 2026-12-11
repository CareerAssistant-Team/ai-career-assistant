
package com.careerassistant.auth.controller;

import com.careerassistant.auth.dto.LinkGoogleRequest;
import com.careerassistant.auth.entity.UserAuth;
import com.careerassistant.auth.repository.UserAuthRepository;
import com.careerassistant.auth.security.GoogleLinkSessionAttributes;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/account/google")
public class GoogleAccountLinkController {

    private final UserAuthRepository userAuthRepository;
    private final PasswordEncoder passwordEncoder;

    public GoogleAccountLinkController(
            UserAuthRepository userAuthRepository,
            PasswordEncoder passwordEncoder) {

        this.userAuthRepository = userAuthRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @PostMapping("/link")
    public ResponseEntity<Map<String, String>> initiateGoogleLink(
            @AuthenticationPrincipal Jwt jwt,
            @Valid @RequestBody LinkGoogleRequest request,
            HttpServletRequest httpRequest) {

        UUID userId = UUID.fromString(jwt.getSubject());

        UserAuth localAuth = userAuthRepository
                .findByUser_IdAndProvider(userId, "LOCAL")
                .orElse(null);

        if (localAuth == null ||
                !passwordEncoder.matches(
                        request.password(),
                        localAuth.getPasswordHash())) {

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of(
                            "message", "Password verification failed"
                    ));
        }

        HttpSession session = httpRequest.getSession(true);

        // Store which existing account is being linked.
        session.setAttribute(
                GoogleLinkSessionAttributes.USER_ID,
                userId.toString()
        );

        // Record when the linking process started.
        session.setAttribute(
                GoogleLinkSessionAttributes.INITIATED_AT,
                System.currentTimeMillis()
        );

        return ResponseEntity.ok(Map.of(
                "message", "Identity verified. Continue with Google authentication.",
                "authorizationUrl", "/oauth2/authorization/google"
        ));
    }
}
