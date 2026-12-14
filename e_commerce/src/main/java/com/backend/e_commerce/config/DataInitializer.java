package com.backend.e_commerce.config;

import com.backend.e_commerce.user.entity.Role;
import com.backend.e_commerce.user.service.UserService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);

    private static final String ADMIN_EMAIL = "admin@shop.com";
    private static final String ADMIN_PASSWORD = "admin123";
    private static final String ADMIN_NAME = "Administrator";

    private final UserService userService;

    public DataInitializer(UserService userService) {
        this.userService = userService;
    }

    @Override
    public void run(String... args) {
        if (!userService.existsByEmail(ADMIN_EMAIL)) {
            userService.createUser(ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD, Role.ADMIN);
            log.info("Seeded admin account: {}", ADMIN_EMAIL);
        }
    }
}
