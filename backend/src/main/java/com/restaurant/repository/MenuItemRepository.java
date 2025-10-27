package com.restaurant.repository;

import com.restaurant.model.MenuItem;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MenuItemRepository extends MongoRepository<MenuItem, String> {
    
    List<MenuItem> findByWorkspaceId(String workspaceId);
    
    List<MenuItem> findByWorkspaceIdAndIsAvailable(String workspaceId, Boolean isAvailable);
    
    long countByWorkspaceIdAndIsAvailable(String workspaceId, Boolean isAvailable);
}
