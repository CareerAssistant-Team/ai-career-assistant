
package com.careerassistant.auth.security;

import com.careerassistant.auth.entity.User;
import com.careerassistant.auth.service.GoogleAccountService;

import com.fasterxml.jackson.databind.ObjectMapper;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.UUID;

@Component
public class GoogleOAuth2SuccessHandler
        implements AuthenticationSuccessHandler {

    private static final long LINK_REQUEST_EXPIRATION_MS =
            5 * 60 * 1000L;

    private final GoogleAccountService googleAccountService;
    private final JwtService jwtService;
    private final ObjectMapper objectMapper;

    @Value("${app.jwt.access-token-expiration:900}")
    private long accessTokenExpiration;

    public GoogleOAuth2SuccessHandler(
            GoogleAccountService googleAccountService,
            JwtService jwtService,
            ObjectMapper objectMapper) {

        this.googleAccountService = googleAccountService;
        this.jwtService = jwtService;
        this.objectMapper = objectMapper;
    }

    @Override
    public void onAuthenticationSuccess(
            HttpServletRequest request,
            HttpServletResponse response,
            Authentication authentication)
            throws IOException, ServletException {

        if (!(authentication.getPrincipal() instanceof OidcUser googleUser)) {
            response.sendError(
                    HttpServletResponse.SC_UNAUTHORIZED,
                    "Invalid Google authentication"
            );
            return;
        }

        try {
            HttpSession session = request.getSession(false);

            String linkUserId = null;
            Long linkInitiatedAt = null;

            if (session != null) {
                Object storedUserId = session.getAttribute(
                        GoogleLinkSessionAttributes.USER_ID
                );

                Object storedTimestamp = session.getAttribute(
                        GoogleLinkSessionAttributes.INITIATED_AT
                );

                if (storedUserId != null || storedTimestamp != null) {

                    // Consume the linking request before processing it.
                    session.removeAttribute(
                            GoogleLinkSessionAttributes.USER_ID
                    );

                    session.removeAttribute(
                            GoogleLinkSessionAttributes.INITIATED_AT
                    );

                    if (!(storedUserId instanceof String) ||
                            !(storedTimestamp instanceof Long)) {

                        throw new IllegalArgumentException(
                                "Invalid account-linking request"
                        );
                    }

                    linkUserId = (String) storedUserId;
                    linkInitiatedAt = (Long) storedTimestamp;
                }
            }

            User user;
            String message;

            if (linkUserId != null) {

                long elapsedTime =
                        System.currentTimeMillis() - linkInitiatedAt;

                if (elapsedTime < 0 ||
                        elapsedTime > LINK_REQUEST_EXPIRATION_MS) {

                    throw new IllegalArgumentException(
                            "Account-linking request expired. Please try again."
                    );
                }

                UUID userId = UUID.fromString(linkUserId);

                user = googleAccountService.linkGoogleAccount(
                        userId,
                        googleUser
                );

                message = "Google account linked successfully";

            } else {

                user = googleAccountService.processGoogleUser(googleUser);

                message = "Google login successful";
            }

            String accessToken = jwtService.generateAccessToken(user);

            Map<String, Object> responseBody = new LinkedHashMap<>();

            responseBody.put("success", true);
            responseBody.put("userId", user.getId());
            responseBody.put("username", user.getUsername());
            responseBody.put("email", user.getEmail());
            responseBody.put("message", message);
            responseBody.put("accessToken", accessToken);
            responseBody.put("tokenType", "Bearer");
            responseBody.put("expiresIn", accessTokenExpiration);

            response.setStatus(HttpServletResponse.SC_OK);
            response.setContentType("application/json");
            response.setCharacterEncoding("UTF-8");

            objectMapper.writeValue(
                    response.getWriter(),
                    responseBody
            );

        } catch (IllegalArgumentException exception) {

            response.setStatus(HttpServletResponse.SC_CONFLICT);
            response.setContentType("application/json");
            response.setCharacterEncoding("UTF-8");

            Map<String, Object> errorResponse = new LinkedHashMap<>();

            errorResponse.put("success", false);
            errorResponse.put("message", exception.getMessage());

            objectMapper.writeValue(
                    response.getWriter(),
                    errorResponse
            );
        }
    }
}
