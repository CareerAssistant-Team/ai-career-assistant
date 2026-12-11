
package com.careerassistant.auth.controller;

import com.careerassistant.auth.security.GoogleOAuth2SuccessHandler;

import jakarta.servlet.http.HttpSession;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.LinkedHashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth/oauth")
public class GoogleOAuthExchangeController {

    private final long accessTokenExpiration;

    public GoogleOAuthExchangeController(
            @Value("${app.jwt.access-token-expiration:900}")
            long accessTokenExpiration) {

        this.accessTokenExpiration = accessTokenExpiration;
    }

    @PostMapping("/exchange")
    public ResponseEntity<Map<String, Object>> exchangeCode(
            @RequestBody Map<String, String> requestBody,
            HttpSession session) {

        String submittedCode = requestBody.get("code");

        if (submittedCode == null || submittedCode.isBlank()) {
            return errorResponse(
                    HttpStatus.BAD_REQUEST,
                    "Authorization code is required."
            );
        }

        Object storedCode = session.getAttribute(
                GoogleOAuth2SuccessHandler.OAUTH_CODE_SESSION_ATTRIBUTE
        );

        Object storedToken = session.getAttribute(
                GoogleOAuth2SuccessHandler.OAUTH_TOKEN_SESSION_ATTRIBUTE
        );

        Object storedExpiry = session.getAttribute(
                GoogleOAuth2SuccessHandler.OAUTH_CODE_EXPIRY_SESSION_ATTRIBUTE
        );

        // Consume the code before validating it, so it cannot be reused.
        session.removeAttribute(
                GoogleOAuth2SuccessHandler.OAUTH_CODE_SESSION_ATTRIBUTE
        );

        session.removeAttribute(
                GoogleOAuth2SuccessHandler.OAUTH_TOKEN_SESSION_ATTRIBUTE
        );

        session.removeAttribute(
                GoogleOAuth2SuccessHandler.OAUTH_CODE_EXPIRY_SESSION_ATTRIBUTE
        );

        if (!(storedCode instanceof String) ||
                !(storedToken instanceof String) ||
                !(storedExpiry instanceof Long)) {

            return errorResponse(
                    HttpStatus.UNAUTHORIZED,
                    "Invalid or already used authorization code. Please sign in again."
            );
        }

        String expectedCode = (String) storedCode;

        boolean codeMatches = MessageDigest.isEqual(
                expectedCode.getBytes(StandardCharsets.UTF_8),
                submittedCode.getBytes(StandardCharsets.UTF_8)
        );

        if (!codeMatches) {
            return errorResponse(
                    HttpStatus.UNAUTHORIZED,
                    "Invalid authorization code. Please sign in again."
            );
        }

        long expiryTime = (Long) storedExpiry;

        if (System.currentTimeMillis() > expiryTime) {
            return errorResponse(
                    HttpStatus.UNAUTHORIZED,
                    "Authorization code expired. Please sign in again."
            );
        }

        Map<String, Object> response = new LinkedHashMap<>();

        response.put("success", true);
        response.put("accessToken", storedToken);
        response.put("tokenType", "Bearer");
        response.put("expiresIn", accessTokenExpiration);
        response.put("message", "Google login successful");

        return ResponseEntity.ok(response);
    }

    private ResponseEntity<Map<String, Object>> errorResponse(
            HttpStatus status,
            String message) {

        Map<String, Object> response = new LinkedHashMap<>();

        response.put("success", false);
        response.put("message", message);

        return ResponseEntity.status(status).body(response);
    }
}
