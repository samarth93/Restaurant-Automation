package com.restaurant.controller;

import com.restaurant.dto.ApiResponse;
import com.restaurant.dto.MenuItemRequest;
import com.restaurant.model.MenuItem;
import com.restaurant.security.JwtTokenProvider;
import com.restaurant.service.MenuService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class MenuController {
    
    @Autowired
    private MenuService menuService;
    
    @Autowired
    private JwtTokenProvider jwtTokenProvider;
    
    // Owner endpoints
    @GetMapping("/owner/menu")
    public ResponseEntity<ApiResponse<List<MenuItem>>> getOwnerMenu(
            @RequestParam String workspaceId,
            @RequestHeader("Authorization") String token) {
        try {
            String userId = jwtTokenProvider.extractUserId(token.substring(7));
            List<MenuItem> items = menuService.getMenuItems(workspaceId, userId);
            return ResponseEntity.ok(ApiResponse.success(items));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }
    
    @PostMapping("/owner/menu")
    public ResponseEntity<ApiResponse<MenuItem>> createMenuItem(
            @RequestParam String workspaceId,
            @Valid @RequestBody MenuItemRequest request,
            @RequestHeader("Authorization") String token) {
        try {
            String userId = jwtTokenProvider.extractUserId(token.substring(7));
            MenuItem item = menuService.createMenuItem(workspaceId, userId, request);
            return ResponseEntity.ok(ApiResponse.success("Menu item created successfully", item));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }
    
    @PutMapping("/owner/menu/{id}")
    public ResponseEntity<ApiResponse<MenuItem>> updateMenuItem(
            @PathVariable String id,
            @RequestParam String workspaceId,
            @Valid @RequestBody MenuItemRequest request,
            @RequestHeader("Authorization") String token) {
        try {
            String userId = jwtTokenProvider.extractUserId(token.substring(7));
            MenuItem item = menuService.updateMenuItem(id, workspaceId, userId, request);
            return ResponseEntity.ok(ApiResponse.success("Menu item updated successfully", item));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }
    
    @DeleteMapping("/owner/menu/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteMenuItem(
            @PathVariable String id,
            @RequestParam String workspaceId,
            @RequestHeader("Authorization") String token) {
        try {
            String userId = jwtTokenProvider.extractUserId(token.substring(7));
            menuService.deleteMenuItem(id, workspaceId, userId);
            return ResponseEntity.ok(ApiResponse.success("Menu item deleted successfully", null));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }
    
    // Public endpoint
    @GetMapping("/menu/{workspaceId}")
    public ResponseEntity<ApiResponse<List<MenuItem>>> getPublicMenu(@PathVariable String workspaceId) {
        try {
            List<MenuItem> items = menuService.getPublicMenu(workspaceId);
            return ResponseEntity.ok(ApiResponse.success(items));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }
}
