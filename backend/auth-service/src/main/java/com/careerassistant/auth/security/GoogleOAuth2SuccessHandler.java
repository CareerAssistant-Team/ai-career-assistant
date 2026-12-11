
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
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.security.SecureRandom;
import java.util.Base64;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.UUID;

@Component
public class GoogleOAuth2SuccessHandler
        implements AuthenticationSuccessHandler {

    private static final long LINK_REQUEST_EXPIRATION_MS =
            5 * 60 * 1000L;

    private static final long OAUTH_CODE_EXPIRATION_MS =
            60 * 1000L;

    public static final String OAUTH_CODE_SESSION_ATTRIBUTE =
            "GOOGLE_OAUTH_CODE";

    public static final String OAUTH_TOKEN_SESSION_ATTRIBUTE =
            "GOOGLE_OAUTH_ACCESS_TOKEN";

    public static final String OAUTH_CODE_EXPIRY_SESSION_ATTRIBUTE =
            "GOOGLE_OAUTH_CODE_EXPIRY";

    private static final SecureRandom SECURE_RANDOM =
            new SecureRandom();

    private final GoogleAccountService googleAccountService;
    private final JwtService jwtService;
    private final ObjectMapper objectMapper;

    @Value("${app.jwt.access-token-expiration:900}")
    private long accessTokenExpiration;

    @Value("${app.frontend-base-url:http://localhost:5173}")
    private String frontendBaseUrl;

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

                    // Consume the account-linking request before processing it.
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

                // Preserve the existing account-linking response.
                String accessToken =
                        jwtService.generateAccessToken(user);

                Map<String, Object> responseBody = new LinkedHashMap<>();

                responseBody.put("success", true);
                responseBody.put("userId", user.getId());
                responseBody.put("username", user.getUsername());
                responseBody.put("email", user.getEmail());
                responseBody.put(
                        "message",
                        "Google account linked successfully"
                );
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

                return;
            }

            // Normal Google login.
            user = googleAccountService.processGoogleUser(googleUser);

            String accessToken =
                    jwtService.generateAccessToken(user);

            // Create a cryptographically random, one-time authorization code.
            byte[] randomBytes = new byte[32];
            SECURE_RANDOM.nextBytes(randomBytes);

            String oneTimeCode = Base64.getUrlEncoder()
                    .withoutPadding()
                    .encodeToString(randomBytes);

            // Store the code and JWT in the server-side HTTP session.
            session = request.getSession(true);

            session.setAttribute(
                    OAUTH_CODE_SESSION_ATTRIBUTE,
                    oneTimeCode
            );

            session.setAttribute(
                    OAUTH_TOKEN_SESSION_ATTRIBUTE,
                    accessToken
            );

            session.setAttribute(
                    OAUTH_CODE_EXPIRY_SESSION_ATTRIBUTE,
                    System.currentTimeMillis() + OAUTH_CODE_EXPIRATION_MS
            );

            String redirectUrl =
                    frontendBaseUrl.replaceAll("/+$", "")
                            + "/oauth/callback?code="
                            + URLEncoder.encode(
                                    oneTimeCode,
                                    StandardCharsets.UTF_8
                            );

            response.sendRedirect(redirectUrl);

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
