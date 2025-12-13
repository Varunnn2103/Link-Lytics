package com.reducer.ServiceTests;

import com.reducer.dtos.LoginUser;
import com.reducer.model.User;
import com.reducer.repository.UserRepository;
import com.reducer.Security.jwt.JwtAuthenticationResponse;
import com.reducer.Security.jwt.JwtUtils;
import com.reducer.service.UserDetailsImpl;
import com.reducer.service.UserService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Collections;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class UserServiceTest {

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private UserRepository userRepository;

    @Mock
    private AuthenticationManager authenticationManager;

    @Mock
    private JwtUtils jwtUtils;

    @InjectMocks
    private UserService userService;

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
    void registerUser_ShouldEncodePasswordAndSaveUser() {
        User user = new User();
        user.setPassword("rawPassword123");

        when(passwordEncoder.encode("rawPassword123")).thenReturn("encodedPasswordHash");

        userService.registerUser(user);

        assertEquals("encodedPasswordHash", user.getPassword());
        verify(userRepository, times(1)).save(user);
    }

    @Test
    void loginUser_ShouldAuthenticateAndGenerateToken() {
        // Arrange
        LoginUser loginUser = new LoginUser();
        loginUser.setUsername("testuser");
        loginUser.setPassword("rawPassword123");

        // Mock Authentication
        Authentication authentication = mock(Authentication.class);
        UserDetailsImpl userDetails = createMockUserDetails();

        // Mock the AuthenticationManager to return the mocked Authentication object
        when(authenticationManager.authenticate(any(UsernamePasswordAuthenticationToken.class))).thenReturn(authentication);

        // Mock the Authentication object to return the UserDetailsImpl principal
        when(authentication.getPrincipal()).thenReturn(userDetails);

        // Mock JWT generation
        String expectedJwt = "mock_jwt_token_12345";
        when(jwtUtils.generateToken(userDetails)).thenReturn(expectedJwt);

        // Mock SecurityContextHolder
        SecurityContext securityContext = mock(SecurityContext.class);
        SecurityContextHolder.setContext(securityContext);

        // Act
        JwtAuthenticationResponse response = userService.LoginUser(loginUser);

        // Assert
        assertNotNull(response);
        assertEquals(expectedJwt, response.getToken());

        // Verify SecurityContext was set
        verify(securityContext, times(1)).setAuthentication(authentication);

        // Clean up SecurityContextHolder
        SecurityContextHolder.clearContext();
    }
}