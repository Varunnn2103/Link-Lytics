package com.reducer.controller;

import com.reducer.Security.jwt.JwtAuthenticationResponse;
import com.reducer.dtos.LoginUser;
import com.reducer.dtos.RegisterRequest;
import com.reducer.model.User;
import com.reducer.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletResponse;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
@AllArgsConstructor
@Tag(name = "Authentication", description = "User registration and login endpoints.")
public class authController {

    private UserService userService;

    @Operation(summary = "Authenticate User", description = "Logs in a user and returns a JSON Web Token (JWT).")
    @PostMapping("/public/login")
    public ResponseEntity<?> authenticateUser(@RequestBody LoginUser loginUser, HttpServletResponse response) {
        JwtAuthenticationResponse authResponse = userService.LoginUser(loginUser);
        String jwtToken = authResponse.getToken();
        ResponseCookie cookie = ResponseCookie.from("token", jwtToken)
                .httpOnly(true)
                .secure(true)          // Required for SameSite=None
                .sameSite("None")      // Allows cross-site cookies (frontend ↔ backend)
                .path("/")
                .maxAge(7 * 24 * 60 * 60)
                .build();
        response.addHeader("Set-Cookie", cookie.toString());
        return ResponseEntity.ok(userService.LoginUser(loginUser));
    }

    @Operation(summary = "Register New User", description = "Registers a new user account with default 'ROLE_USER' role.")
    @PostMapping("/public/register")
    public ResponseEntity<?> registerUser(@RequestBody RegisterRequest registerRequest) {
        User user = new User();
        user.setUsername(registerRequest.getUsername());
        user.setEmail(registerRequest.getEmail());
        user.setRole("ROLE_USER");
        user.setPassword(registerRequest.getPassword());
        userService.registerUser(user);
        return ResponseEntity.ok("Registered User Successfully..!");
    }
}