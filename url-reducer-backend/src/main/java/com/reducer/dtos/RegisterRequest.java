package com.reducer.dtos;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

@Data
@Schema(description = "DTO for user registration request.")
public class RegisterRequest {

    @Schema(description = "Desired username for the new user", example = "jane_smith")
    private String username;

    @Schema(description = "User's email address", example = "jane.smith@example.com")
    private String email;

    @Schema(description = "Desired password for the new user", example = "password456")
    private String password;

}
