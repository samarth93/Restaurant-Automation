package com.restaurant.controller;

import com.restaurant.dto.ApiResponse;
import com.restaurant.dto.WorkspaceCreateRequest;
import com.restaurant.dto.WorkspaceResponse;
import com.restaurant.security.JwtTokenProvider;
import com.restaurant.service.WorkspaceService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/workspaces")
public class WorkspaceController {
    
    @Autowired
    private WorkspaceService workspaceService;
    
    @Autowired
    private JwtTokenProvider jwtTokenProvider;
    
    @PostMapping
    public ResponseEntity<ApiResponse<WorkspaceResponse>> createWorkspace(
            @Valid @RequestBody WorkspaceCreateRequest request,
            @RequestHeader("Authorization") String token) {
        try {
            String userId = jwtTokenProvider.extractUserId(token.substring(7));
            WorkspaceResponse response = workspaceService.createWorkspace(request, userId);
            return ResponseEntity.ok(ApiResponse.success("Workspace created successfully", response));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }
    
    @GetMapping
    public ResponseEntity<ApiResponse<List<WorkspaceResponse>>> getAllWorkspaces() {
        try {
            List<WorkspaceResponse> workspaces = workspaceService.getAllWorkspaces();
            return ResponseEntity.ok(ApiResponse.success(workspaces));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<WorkspaceResponse>> getWorkspace(@PathVariable String id) {
        try {
            WorkspaceResponse workspace = workspaceService.getWorkspaceById(id);
            return ResponseEntity.ok(ApiResponse.success(workspace));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteWorkspace(@PathVariable String id) {
        try {
            workspaceService.deleteWorkspace(id);
            return ResponseEntity.ok(ApiResponse.success("Workspace deleted successfully", null));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }
}
