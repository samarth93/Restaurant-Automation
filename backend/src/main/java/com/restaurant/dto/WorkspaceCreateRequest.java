package com.restaurant.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class WorkspaceCreateRequest {
    
    @NotBlank(message = "Workspace name is required")
    private String name;
    
    @NotBlank(message = "Owner email is required")
    @Email(message = "Owner email should be valid")
    private String ownerEmail;
    
    @NotBlank(message = "Owner password is required")
    private String ownerPassword;
}
