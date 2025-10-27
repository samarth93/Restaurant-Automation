package com.restaurant.service;

import com.restaurant.dto.AnalyticsResponse;
import com.restaurant.model.Order;
import com.restaurant.repository.CustomerRepository;
import com.restaurant.repository.MenuItemRepository;
import com.restaurant.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class AnalyticsService {
    
    @Autowired
    private OrderRepository orderRepository;
    
    @Autowired
    private CustomerRepository customerRepository;
    
    @Autowired
    private MenuItemRepository menuItemRepository;
    
    @Autowired
    private WorkspaceService workspaceService;
    
    public AnalyticsResponse getDailyAnalytics(String workspaceId, String userId) {
        workspaceService.verifyWorkspaceOwnership(workspaceId, userId);
        
        LocalDateTime startOfDay = LocalDateTime.of(LocalDate.now(), LocalTime.MIN);
        LocalDateTime endOfDay = LocalDateTime.of(LocalDate.now(), LocalTime.MAX);
        
        return generateAnalytics(workspaceId, startOfDay, endOfDay, 1);
    }
    
    public AnalyticsResponse getWeeklyAnalytics(String workspaceId, String userId) {
        workspaceService.verifyWorkspaceOwnership(workspaceId, userId);
        
        LocalDateTime endDate = LocalDateTime.now();
        LocalDateTime startDate = endDate.minusDays(7);
        
        return generateAnalytics(workspaceId, startDate, endDate, 7);
    }
    
    public AnalyticsResponse getYearlyAnalytics(String workspaceId, String userId) {
        workspaceService.verifyWorkspaceOwnership(workspaceId, userId);
        
        LocalDateTime endDate = LocalDateTime.now();
        LocalDateTime startDate = endDate.minusYears(1);
        
        return generateAnalytics(workspaceId, startDate, endDate, 365);
    }
    
    private AnalyticsResponse generateAnalytics(String workspaceId, LocalDateTime startDate, LocalDateTime endDate, int days) {
        List<Order> orders = orderRepository.findByWorkspaceIdAndOrderDateBetween(workspaceId, startDate, endDate);
        
        long totalOrders = orders.size();
        double totalRevenue = orders.stream()
                .mapToDouble(Order::getTotalAmount)
                .sum();
        double averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0.0;
        long uniqueCustomers = customerRepository.countByWorkspaceId(workspaceId);
        
        // Daily data
        Map<String, List<Order>> ordersByDate = orders.stream()
                .collect(Collectors.groupingBy(order -> 
                    order.getOrderDate().toLocalDate().toString()
                ));
        
        List<AnalyticsResponse.DailyData> dailyData = new ArrayList<>();
        for (Map.Entry<String, List<Order>> entry : ordersByDate.entrySet()) {
            String date = entry.getKey();
            List<Order> dayOrders = entry.getValue();
            long dayOrderCount = dayOrders.size();
            double dayRevenue = dayOrders.stream()
                    .mapToDouble(Order::getTotalAmount)
                    .sum();
            dailyData.add(new AnalyticsResponse.DailyData(date, dayOrderCount, dayRevenue));
        }
        
        // Sort by date
        dailyData.sort((a, b) -> a.getDate().compareTo(b.getDate()));
        
        // Popular categories
        Map<String, Long> popularCategories = new HashMap<>();
        for (Order order : orders) {
            for (Order.OrderItem item : order.getItems()) {
                menuItemRepository.findById(item.getMenuItemId()).ifPresent(menuItem -> {
                    String category = menuItem.getCategory();
                    popularCategories.put(category, popularCategories.getOrDefault(category, 0L) + item.getQuantity());
                });
            }
        }
        
        // Recent orders
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm");
        List<AnalyticsResponse.RecentOrder> recentOrders = orders.stream()
                .limit(10)
                .map(order -> {
                    String customerName = "Unknown";
                    // In a real implementation, fetch customer name
                    return new AnalyticsResponse.RecentOrder(
                        order.getId(),
                        customerName,
                        order.getTotalAmount(),
                        order.getOrderDate().format(formatter),
                        order.getItems().size()
                    );
                })
                .collect(Collectors.toList());
        
        return new AnalyticsResponse(
            totalOrders,
            totalRevenue,
            averageOrderValue,
            uniqueCustomers,
            dailyData,
            popularCategories,
            recentOrders
        );
    }
}
