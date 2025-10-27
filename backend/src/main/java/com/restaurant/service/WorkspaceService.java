package com.restaurant.service;

import com.restaurant.dto.WorkspaceCreateRequest;
import com.restaurant.dto.WorkspaceResponse;
import com.restaurant.model.User;
import com.restaurant.model.Workspace;
import com.restaurant.repository.UserRepository;
import com.restaurant.repository.WorkspaceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class WorkspaceService {
    
    @Autowired
    private WorkspaceRepository workspaceRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Transactional
    public WorkspaceResponse createWorkspace(WorkspaceCreateRequest request, String adminId) {
        // Create owner user
        if (userRepository.existsByEmail(request.getOwnerEmail())) {
            throw new RuntimeException("User with this email already exists");
        }
        
        User owner = new User();
        owner.setEmail(request.getOwnerEmail());
        owner.setPasswordHash(passwordEncoder.encode(request.getOwnerPassword()));
        owner.setRole(User.Role.OWNER);
        owner.setCreatedAt(LocalDateTime.now());
        owner = userRepository.save(owner);
        
        // Create workspace
        Workspace workspace = new Workspace();
        workspace.setName(request.getName());
        workspace.setOwnerId(owner.getId());
        workspace.setCreatedBy(adminId);
        workspace.setQrCode(generateUniqueQrCode());
        workspace.setIsActive(true);
        workspace.setCreatedAt(LocalDateTime.now());
        workspace.setUpdatedAt(LocalDateTime.now());
        workspace = workspaceRepository.save(workspace);
        
        return mapToResponse(workspace, owner.getEmail());
    }
    
    public List<WorkspaceResponse> getAllWorkspaces() {
        return workspaceRepository.findAll().stream()
                .map(workspace -> {
                    String ownerEmail = userRepository.findById(workspace.getOwnerId())
                            .map(User::getEmail)
                            .orElse("Unknown");
                    return mapToResponse(workspace, ownerEmail);
                })
                .collect(Collectors.toList());
    }
    
    public WorkspaceResponse getWorkspaceById(String id) {
        Workspace workspace = workspaceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Workspace not found"));
        String ownerEmail = userRepository.findById(workspace.getOwnerId())
                .map(User::getEmail)
                .orElse("Unknown");
        return mapToResponse(workspace, ownerEmail);
    }
    
    public Workspace getWorkspaceByQrCode(String qrCode) {
        return workspaceRepository.findByQrCode(qrCode)
                .orElseThrow(() -> new RuntimeException("Workspace not found"));
    }
    
    @Transactional
    public void deleteWorkspace(String id) {
        Workspace workspace = workspaceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Workspace not found"));
        
        // Delete owner user
        userRepository.deleteById(workspace.getOwnerId());
        
        // Delete workspace (other related data like menu items, orders will be handled separately)
        workspaceRepository.deleteById(id);
    }
    
    public void verifyWorkspaceOwnership(String workspaceId, String userId) {
        Workspace workspace = workspaceRepository.findById(workspaceId)
                .orElseThrow(() -> new RuntimeException("Workspace not found"));
        
        if (!workspace.getOwnerId().equals(userId)) {
            throw new RuntimeException("Unauthorized access to workspace");
        }
    }
    
    private String generateUniqueQrCode() {
        String qrCode;
        do {
            qrCode = UUID.randomUUID().toString().substring(0, 8);
        } while (workspaceRepository.existsByQrCode(qrCode));
        return qrCode;
    }
    
    private WorkspaceResponse mapToResponse(Workspace workspace, String ownerEmail) {
        return new WorkspaceResponse(
            workspace.getId(),
            workspace.getName(),
            workspace.getOwnerId(),
            ownerEmail,
            workspace.getQrCode(),
            workspace.getIsActive(),
            workspace.getCreatedAt(),
            workspace.getUpdatedAt()
        );
    }
}
