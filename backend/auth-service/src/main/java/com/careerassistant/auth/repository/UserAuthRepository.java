
package com.careerassistant.auth.repository;

import com.careerassistant.auth.entity.UserAuth;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface UserAuthRepository extends JpaRepository<UserAuth, UUID> {

    Optional<UserAuth> findByUser_IdAndProvider(
        UUID userId,
        String provider
    );

    Optional<UserAuth> findByProviderAndProviderUserId(
        String provider,
        String providerUserId
    );

}
