package com.restaurant.service;

import com.restaurant.dto.LoginRequest;
import com.restaurant.dto.LoginResponse;
import com.restaurant.model.User;
import com.restaurant.model.Workspace;
import com.restaurant.repository.UserRepository;
import com.restaurant.repository.WorkspaceRepository;
import com.restaurant.security.JwtTokenProvider;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class AuthService {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private WorkspaceRepository workspaceRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Autowired
    private JwtTokenProvider jwtTokenProvider;
    
    public LoginResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));
        
        if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
            throw new RuntimeException("Invalid email or password");
        }
        
        user.setLastLogin(LocalDateTime.now());
        userRepository.save(user);
        
        String token = jwtTokenProvider.generateToken(
            user.getEmail(), 
            user.getRole().name(), 
            user.getId()
        );
        
        String workspaceId = null;
        if (user.getRole() == User.Role.OWNER) {
            Workspace workspace = workspaceRepository.findByOwnerId(user.getId())
                    .stream()
                    .findFirst()
                    .orElse(null);
            if (workspace != null) {
                workspaceId = workspace.getId();
            }
        }
        
        return new LoginResponse(
            token, 
            user.getEmail(), 
            user.getRole().name(), 
            user.getId(),
            workspaceId
        );
    }
    
    public User createUser(String email, String password, User.Role role) {
        if (userRepository.existsByEmail(email)) {
            throw new RuntimeException("User with this email already exists");
        }
        
        User user = new User();
        user.setEmail(email);
        user.setPasswordHash(passwordEncoder.encode(password));
        user.setRole(role);
        user.setCreatedAt(LocalDateTime.now());
        
        return userRepository.save(user);
    }
}
