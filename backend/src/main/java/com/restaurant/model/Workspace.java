package com.restaurant.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Document(collection = "workspaces")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Workspace {
    
    @Id
    private String id;
    
    private String name;
    
    @Indexed
    private String ownerId;
    
    private String createdBy;
    
    @Indexed(unique = true)
    private String qrCode;
    
    private Boolean isActive = true;
    
    @CreatedDate
    private LocalDateTime createdAt;
    
    @LastModifiedDate
    private LocalDateTime updatedAt;
}
