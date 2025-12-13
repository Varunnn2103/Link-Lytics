package com.reducer.service;

import com.reducer.dtos.LoginUser;
import com.reducer.model.User;
import com.reducer.repository.UserRepository;
import com.reducer.Security.jwt.JwtAuthenticationResponse;
import com.reducer.Security.jwt.JwtUtils;
import lombok.AllArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
public class UserService {

    private PasswordEncoder passwordEncoder;
    private UserRepository userRepository;
    private AuthenticationManager authenticationManager;
    private JwtUtils jwtUtils;


    public void registerUser(User user){
        System.out.println("Using PasswordEncoder: " + passwordEncoder.getClass().getName());
        String encodedPassword = passwordEncoder.encode(user.getPassword());

        System.out.println("Original Password: [REDACTED]");
        System.out.println("Encoded Password to be saved: " + encodedPassword);

        user.setPassword(encodedPassword);
        userRepository.save(user);
    }

    public JwtAuthenticationResponse LoginUser(LoginUser loginUser){
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginUser.getUsername(),loginUser.getPassword()));

        SecurityContextHolder.getContext().setAuthentication(authentication);
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        String jwt = jwtUtils.generateToken(userDetails);

        return new JwtAuthenticationResponse(jwt);
    }

    public User findByUserName(String name) {
        return userRepository.findByUsername(name).orElseThrow(()-> new UsernameNotFoundException("User not found with username: " +name));
    }
}