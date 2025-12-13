package com.reducer.dtos;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

@Data
@Schema(description = "DTO for user login request.")
public class LoginUser {

    @Schema(description = "User's unique username", example = "john_doe")
    private String username;

    @Schema(description = "User's password", example = "secure123")
    private String password;

}