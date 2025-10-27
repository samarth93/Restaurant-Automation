package com.restaurant.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AnalyticsResponse {
    private Long totalOrders;
    private Double totalRevenue;
    private Double averageOrderValue;
    private Long uniqueCustomers;
    private List<DailyData> dailyData;
    private Map<String, Long> popularCategories;
    private List<RecentOrder> recentOrders;
    
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class DailyData {
        private String date;
        private Long orders;
        private Double revenue;
    }
    
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class RecentOrder {
        private String orderId;
        private String customerName;
        private Double totalAmount;
        private String orderDate;
        private Integer itemCount;
    }
}
