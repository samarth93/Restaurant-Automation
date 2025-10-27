package com.restaurant.service;

import com.restaurant.dto.OrderRequest;
import com.restaurant.model.Customer;
import com.restaurant.model.MenuItem;
import com.restaurant.model.Order;
import com.restaurant.repository.CustomerRepository;
import com.restaurant.repository.MenuItemRepository;
import com.restaurant.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class OrderService {
    
    @Autowired
    private OrderRepository orderRepository;
    
    @Autowired
    private CustomerRepository customerRepository;
    
    @Autowired
    private MenuItemRepository menuItemRepository;
    
    @Transactional
    public Order createOrder(OrderRequest request) {
        // Find or create customer
        Customer customer = customerRepository
                .findByWorkspaceIdAndPhone(request.getWorkspaceId(), request.getCustomerPhone())
                .orElseGet(() -> {
                    Customer newCustomer = new Customer();
                    newCustomer.setWorkspaceId(request.getWorkspaceId());
                    newCustomer.setName(request.getCustomerName());
                    newCustomer.setPhone(request.getCustomerPhone());
                    newCustomer.setDateOfBirth(request.getCustomerDateOfBirth());
                    newCustomer.setCreatedAt(LocalDateTime.now());
                    return customerRepository.save(newCustomer);
                });
        
        // Create order
        Order order = new Order();
        order.setWorkspaceId(request.getWorkspaceId());
        order.setCustomerId(customer.getId());
        order.setTableIdentifier(request.getTableIdentifier());
        order.setOrderDate(LocalDateTime.now());
        
        // Process order items
        List<Order.OrderItem> orderItems = new ArrayList<>();
        double totalAmount = 0.0;
        
        for (OrderRequest.OrderItemRequest itemRequest : request.getItems()) {
            MenuItem menuItem = menuItemRepository.findById(itemRequest.getMenuItemId())
                    .orElseThrow(() -> new RuntimeException("Menu item not found: " + itemRequest.getMenuItemId()));
            
            Order.OrderItem orderItem = new Order.OrderItem();
            orderItem.setMenuItemId(menuItem.getId());
            orderItem.setName(menuItem.getName());
            orderItem.setPrice(menuItem.getPrice());
            orderItem.setQuantity(itemRequest.getQuantity());
            
            orderItems.add(orderItem);
            totalAmount += menuItem.getPrice() * itemRequest.getQuantity();
        }
        
        order.setItems(orderItems);
        order.setTotalAmount(totalAmount);
        
        return orderRepository.save(order);
    }
    
    public List<Order> getWorkspaceOrders(String workspaceId, String userId) {
        // Verify ownership handled in controller
        return orderRepository.findByWorkspaceIdOrderByOrderDateDesc(workspaceId);
    }
}
