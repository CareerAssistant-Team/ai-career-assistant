
package com.careerassistant.auth.controller;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.LinkedHashMap;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class MeController {

    @GetMapping("/me")
    public Map<String, Object> getCurrentUser(
            @AuthenticationPrincipal Jwt jwt) {

        Map<String, Object> response = new LinkedHashMap<>();

        response.put("userId", jwt.getSubject());
        response.put("username", jwt.getClaimAsString("username"));
        response.put("email", jwt.getClaimAsString("email"));
        response.put("authenticated", true);

        return response;
    }
}
