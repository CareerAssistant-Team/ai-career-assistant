
package com.careerassistant.auth.service;

import com.careerassistant.auth.entity.User;
import com.careerassistant.auth.entity.UserAuth;
import com.careerassistant.auth.repository.UserRepository;
import com.careerassistant.auth.repository.UserAuthRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;

import java.util.Locale;
import java.util.UUID;

@Service
public class GoogleAccountService {

    private final UserRepository userRepository;
    private final UserAuthRepository userAuthRepository;

    public GoogleAccountService(
            UserRepository userRepository,
            UserAuthRepository userAuthRepository) {

        this.userRepository = userRepository;
        this.userAuthRepository = userAuthRepository;
    }

    // Normal Google registration and login.
    @Transactional
    public User processGoogleUser(OidcUser googleUser) {

        String googleId = googleUser.getSubject();

        UserAuth existingGoogleAuth = userAuthRepository
                .findByProviderAndProviderUserId("GOOGLE", googleId)
                .orElse(null);

        if (existingGoogleAuth != null) {

            User existingUser = existingGoogleAuth.getUser();

            if (!"ACTIVE".equals(existingUser.getAccountStatus())) {
                throw new IllegalArgumentException(
                        "This account is not available"
                );
            }

            return existingUser;
        }

        if (!Boolean.TRUE.equals(googleUser.getEmailVerified())) {
            throw new IllegalArgumentException(
                    "Google account email is not verified"
            );
        }

        String email = googleUser.getEmail();

        if (email == null || email.isBlank()) {
            throw new IllegalArgumentException(
                    "Google did not provide an email address"
            );
        }

        email = email.trim().toLowerCase(Locale.ROOT);

        if (userRepository.existsByEmail(email)) {
            throw new IllegalArgumentException(
                    "An account with this email already exists. "
                    + "Please sign in using your existing login method "
                    + "and link Google from your account settings."
            );
        }

        User user = new User();

        user.setFullName(googleUser.getFullName() != null
                ? googleUser.getFullName()
                : email);

        user.setEmail(email);
        user.setEmailVerified(true);
        user.setUsername(null);

        userRepository.save(user);

        UserAuth userAuth = new UserAuth();

        userAuth.setUser(user);
        userAuth.setProvider("GOOGLE");
        userAuth.setProviderUserId(googleId);
        userAuth.setPasswordHash(null);

        userAuthRepository.save(userAuth);

        return user;
    }

    // Link Google to an already authenticated application account.
    @Transactional
    public User linkGoogleAccount(UUID userId, OidcUser googleUser) {

        String googleId = googleUser.getSubject();

        if (!Boolean.TRUE.equals(googleUser.getEmailVerified())) {
            throw new IllegalArgumentException(
                    "Google account email is not verified"
            );
        }

        // Find the application account being linked.
        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new IllegalArgumentException("User account not found")
                );

        if (!"ACTIVE".equals(user.getAccountStatus())) {
            throw new IllegalArgumentException(
                    "This account is not available"
            );
        }

        // Check whether this Google identity is already connected.
        UserAuth existingGoogleIdentity = userAuthRepository
                .findByProviderAndProviderUserId("GOOGLE", googleId)
                .orElse(null);

        if (existingGoogleIdentity != null) {

            if (existingGoogleIdentity.getUser().getId().equals(userId)) {
                return user;
            }

            throw new IllegalArgumentException(
                    "This Google account is already linked to another account"
            );
        }

        // A user can have only one Google identity.
        boolean alreadyHasGoogle = userAuthRepository
                .findByUser_IdAndProvider(userId, "GOOGLE")
                .isPresent();

        if (alreadyHasGoogle) {
            throw new IllegalArgumentException(
                    "A Google account is already linked to this account"
            );
        }

        // Connect Google to the authenticated application account.
        UserAuth userAuth = new UserAuth();

        userAuth.setUser(user);
        userAuth.setProvider("GOOGLE");
        userAuth.setProviderUserId(googleId);
        userAuth.setPasswordHash(null);

        userAuthRepository.save(userAuth);

        return user;
    }
}
