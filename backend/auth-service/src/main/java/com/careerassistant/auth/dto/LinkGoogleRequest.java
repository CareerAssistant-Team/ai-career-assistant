
package com.careerassistant.auth.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record LinkGoogleRequest(

        @NotBlank(message = "Password is required")
        @Size(max = 72, message = "Invalid password")
        String password

) {}
