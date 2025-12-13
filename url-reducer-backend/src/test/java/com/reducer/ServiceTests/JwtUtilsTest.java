package com.reducer.ServiceTests;

import com.reducer.Security.jwt.JwtUtils;
import com.reducer.service.UserDetailsImpl;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import jakarta.servlet.http.HttpServletRequest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.test.util.ReflectionTestUtils;

import java.security.Key;
import java.util.Collections;
import java.util.Date;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
public class JwtUtilsTest {

    // A consistent, short-term secret for testing (must be Base64 encoded)
    private static final String TEST_SECRET = "YzgyYWY3ZWE1NDY3ODg3NTU0ZTk5NDI5NjEzODNhMjQxMmRlNWQ3YTk2MjQzNDIwNzg5YzY0NjY3ODQ1NjYwYmY=";
    private static final int TEST_EXPIRATION_MS = 60000; // 1 minute

    @InjectMocks
    private JwtUtils jwtUtils;

    @Mock
    private HttpServletRequest request;

    @BeforeEach
    void setUp() {
        // Use ReflectionTestUtils to inject the private fields in JwtUtils
        ReflectionTestUtils.setField(jwtUtils, "jwtSecret", TEST_SECRET);
        ReflectionTestUtils.setField(jwtUtils, "jwtExpirationMs", TEST_EXPIRATION_MS);
    }

    // Helper method to create a UserDetailsImpl instance
    private UserDetailsImpl createMockUserDetails() {
        return new UserDetailsImpl(
                1L,
                "testuser",
                "test@example.com",
                "encodedPassword",
                Collections.singletonList(new SimpleGrantedAuthority("ROLE_USER"))
        );
    }

    @Test
    void getJwtFromHeader_ValidBearerToken_ReturnsToken() {
        // Arrange
        String fullHeader = "Bearer token12345";
        when(request.getHeader("Authorization")).thenReturn(fullHeader);

        // Act
        String token = jwtUtils.getJwtFromHeader(request);

        // Assert
        assertEquals("token12345", token);
    }

    @Test
    void getJwtFromHeader_MissingBearerPrefix_ReturnsNull() {
        // Arrange
        when(request.getHeader("Authorization")).thenReturn("token12345");

        // Act
        String token = jwtUtils.getJwtFromHeader(request);

        // Assert
        assertNull(token);
    }

    @Test
    void getJwtFromHeader_NullHeader_ReturnsNull() {
        // Arrange
        when(request.getHeader("Authorization")).thenReturn(null);

        // Act
        String token = jwtUtils.getJwtFromHeader(request);

        // Assert
        assertNull(token);
    }

    @Test
    void generateToken_ValidUserDetails_ReturnsValidJwt() {
        // Arrange
        UserDetailsImpl userDetails = createMockUserDetails();

        // Act
        String jwt = jwtUtils.generateToken(userDetails);

        // Assert
        assertNotNull(jwt);
        assertEquals(3, jwt.split("\\.").length); // Check JWT structure (header.payload.signature)
    }

    @Test
    void getUserNameFromJwtToken_ValidToken_ReturnsUsername() {
        // Arrange
        UserDetailsImpl userDetails = createMockUserDetails();
        String jwt = jwtUtils.generateToken(userDetails);

        // Act
        String username = jwtUtils.getUserNameFromJwtToken(jwt);

        // Assert
        assertEquals("testuser", username);
    }
    

    @Test
    void validateToken_ExpiredToken_ThrowsException() {
        // Arrange
        // Manually create an expired token for testing
        Key key = Keys.hmacShaKeyFor(Decoders.BASE64.decode(TEST_SECRET));
        String expiredJwt = Jwts.builder()
                .subject("expireduser")
                .issuedAt(new Date(new Date().getTime() - TEST_EXPIRATION_MS - 1000)) // Issued in the past
                .expiration(new Date(new Date().getTime() - 1000)) // Expired 1 second ago
                .signWith(key, SignatureAlgorithm.HS256)
                .compact();

        // Act & Assert
        assertThrows(IllegalArgumentException.class, () -> jwtUtils.validateToken(expiredJwt));
    }


}