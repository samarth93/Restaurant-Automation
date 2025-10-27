package com.restaurant.repository;

import com.restaurant.model.Order;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface OrderRepository extends MongoRepository<Order, String> {
    
    List<Order> findByWorkspaceId(String workspaceId);
    
    List<Order> findByWorkspaceIdOrderByOrderDateDesc(String workspaceId);
    
    List<Order> findByWorkspaceIdAndOrderDateBetween(
        String workspaceId, 
        LocalDateTime startDate, 
        LocalDateTime endDate
    );
    
    long countByWorkspaceId(String workspaceId);
    
    long countByWorkspaceIdAndOrderDateBetween(
        String workspaceId, 
        LocalDateTime startDate, 
        LocalDateTime endDate
    );
}
