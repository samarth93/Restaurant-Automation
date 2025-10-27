package com.restaurant.config;

import com.restaurant.model.User;
import com.restaurant.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initDatabase(UserRepository userRepository, BCryptPasswordEncoder passwordEncoder) {
        return args -> {
            // Create admin user if not exists
            if (!userRepository.existsByEmail("admin@restaurant.com")) {
                User admin = new User();
                admin.setEmail("admin@restaurant.com");
                admin.setRole(User.Role.ADMIN);
                admin.setPasswordHash(passwordEncoder.encode("admin123"));
                userRepository.save(admin);
                System.out.println("✅ Admin user created: admin@restaurant.com / admin123");
            } else {
                System.out.println("✅ Admin user already exists");
            }
        };
    }
}
