package com.restaurant.controller;

import com.restaurant.dto.AnalyticsResponse;
import com.restaurant.dto.ApiResponse;
import com.restaurant.security.JwtTokenProvider;
import com.restaurant.service.AnalyticsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/analytics")
public class AnalyticsController {
    
    @Autowired
    private AnalyticsService analyticsService;
    
    @Autowired
    private JwtTokenProvider jwtTokenProvider;
    
    @GetMapping("/daily")
    public ResponseEntity<ApiResponse<AnalyticsResponse>> getDailyAnalytics(
            @RequestParam String workspaceId,
            @RequestHeader("Authorization") String token) {
        try {
            String userId = jwtTokenProvider.extractUserId(token.substring(7));
            AnalyticsResponse analytics = analyticsService.getDailyAnalytics(workspaceId, userId);
            return ResponseEntity.ok(ApiResponse.success(analytics));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }
    
    @GetMapping("/weekly")
    public ResponseEntity<ApiResponse<AnalyticsResponse>> getWeeklyAnalytics(
            @RequestParam String workspaceId,
            @RequestHeader("Authorization") String token) {
        try {
            String userId = jwtTokenProvider.extractUserId(token.substring(7));
            AnalyticsResponse analytics = analyticsService.getWeeklyAnalytics(workspaceId, userId);
            return ResponseEntity.ok(ApiResponse.success(analytics));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }
    
    @GetMapping("/yearly")
    public ResponseEntity<ApiResponse<AnalyticsResponse>> getYearlyAnalytics(
            @RequestParam String workspaceId,
            @RequestHeader("Authorization") String token) {
        try {
            String userId = jwtTokenProvider.extractUserId(token.substring(7));
            AnalyticsResponse analytics = analyticsService.getYearlyAnalytics(workspaceId, userId);
            return ResponseEntity.ok(ApiResponse.success(analytics));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }
}
