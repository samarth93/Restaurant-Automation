package com.restaurant.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;
import java.util.List;

@Data
public class OrderRequest {
    
    @NotBlank(message = "Workspace ID is required")
    private String workspaceId;
    
    @NotBlank(message = "Customer name is required")
    private String customerName;
    
    @NotBlank(message = "Customer phone is required")
    private String customerPhone;
    
    @NotNull(message = "Customer date of birth is required")
    private LocalDate customerDateOfBirth;
    
    @NotEmpty(message = "Order items cannot be empty")
    private List<OrderItemRequest> items;
    
    private String tableIdentifier;
    
    @Data
    public static class OrderItemRequest {
        @NotBlank(message = "Menu item ID is required")
        private String menuItemId;
        
        @NotNull(message = "Quantity is required")
        private Integer quantity;
    }
}
