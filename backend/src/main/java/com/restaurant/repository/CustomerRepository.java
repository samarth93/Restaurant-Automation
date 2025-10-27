package com.restaurant.repository;

import com.restaurant.model.Customer;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CustomerRepository extends MongoRepository<Customer, String> {
    
    List<Customer> findByWorkspaceId(String workspaceId);
    
    Optional<Customer> findByWorkspaceIdAndPhone(String workspaceId, String phone);
    
    long countByWorkspaceId(String workspaceId);
}
