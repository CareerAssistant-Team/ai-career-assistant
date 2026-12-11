
package com.careerassistant.auth.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record LoginRequest(

    @NotBlank(message = "Username or email is required")
    String identifier,

    @NotBlank(message = "Password is required")
    @Size(max = 72, message = "Invalid credentials")
    String password

) {}
