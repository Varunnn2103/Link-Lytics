package com.reducer.dtos;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
@Schema(description = "DTO for JWT authentication response upon successful login.")
public class JwtAuthenticationResponse {

    @Schema(description = "The generated JSON Web Token (JWT)", example = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...")
    private String token;

    @Schema(description = "Token type (always 'Bearer')", example = "Bearer")
    private String type = "Bearer";

    // Adding a no-args constructor for consistency, though not strictly required with @Data and @AllArgsConstructor
    public JwtAuthenticationResponse() {}

    public JwtAuthenticationResponse(String token) {
        this.token = token;
        this.type = "Bearer";
    }
}