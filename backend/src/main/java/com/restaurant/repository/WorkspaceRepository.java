package com.restaurant.repository;

import com.restaurant.model.Workspace;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface WorkspaceRepository extends MongoRepository<Workspace, String> {
    
    List<Workspace> findByOwnerId(String ownerId);
    
    Optional<Workspace> findByQrCode(String qrCode);
    
    boolean existsByQrCode(String qrCode);
}
