package com.restaurant.service;

import com.restaurant.dto.MenuItemRequest;
import com.restaurant.model.MenuItem;
import com.restaurant.repository.MenuItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class MenuService {
    
    @Autowired
    private MenuItemRepository menuItemRepository;
    
    @Autowired
    private WorkspaceService workspaceService;
    
    public List<MenuItem> getMenuItems(String workspaceId, String userId) {
        workspaceService.verifyWorkspaceOwnership(workspaceId, userId);
        return menuItemRepository.findByWorkspaceId(workspaceId);
    }
    
    public List<MenuItem> getPublicMenu(String workspaceId) {
        return menuItemRepository.findByWorkspaceIdAndIsAvailable(workspaceId, true);
    }
    
    public MenuItem createMenuItem(String workspaceId, String userId, MenuItemRequest request) {
        workspaceService.verifyWorkspaceOwnership(workspaceId, userId);
        
        MenuItem menuItem = new MenuItem();
        menuItem.setWorkspaceId(workspaceId);
        menuItem.setName(request.getName());
        menuItem.setDescription(request.getDescription());
        menuItem.setPrice(request.getPrice());
        menuItem.setIngredients(request.getIngredients());
        menuItem.setCategory(request.getCategory());
        menuItem.setImageUrl(request.getImageUrl());
        menuItem.setIsAvailable(request.getIsAvailable());
        menuItem.setCreatedAt(LocalDateTime.now());
        menuItem.setUpdatedAt(LocalDateTime.now());
        
        return menuItemRepository.save(menuItem);
    }
    
    public MenuItem updateMenuItem(String id, String workspaceId, String userId, MenuItemRequest request) {
        MenuItem menuItem = menuItemRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Menu item not found"));
        
        workspaceService.verifyWorkspaceOwnership(menuItem.getWorkspaceId(), userId);
        
        menuItem.setName(request.getName());
        menuItem.setDescription(request.getDescription());
        menuItem.setPrice(request.getPrice());
        menuItem.setIngredients(request.getIngredients());
        menuItem.setCategory(request.getCategory());
        menuItem.setImageUrl(request.getImageUrl());
        menuItem.setIsAvailable(request.getIsAvailable());
        menuItem.setUpdatedAt(LocalDateTime.now());
        
        return menuItemRepository.save(menuItem);
    }
    
    public void deleteMenuItem(String id, String workspaceId, String userId) {
        MenuItem menuItem = menuItemRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Menu item not found"));
        
        workspaceService.verifyWorkspaceOwnership(menuItem.getWorkspaceId(), userId);
        
        menuItemRepository.deleteById(id);
    }
}
