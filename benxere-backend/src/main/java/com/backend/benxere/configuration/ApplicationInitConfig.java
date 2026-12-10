package com.backend.benxere.configuration;
import java.sql.Timestamp;

import com.backend.benxere.constant.PredefinedRole;
import com.backend.benxere.entity.Role;
import com.backend.benxere.entity.User;
import com.backend.benxere.repository.RoleRepository;
import com.backend.benxere.repository.UserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.experimental.NonFinal;
import lombok.extern.slf4j.Slf4j;

@Configuration
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@Slf4j
public class ApplicationInitConfig {

    PasswordEncoder passwordEncoder;

    @NonFinal
    static final String ADMIN_USER_NAME = "admin@gmail.com";

    @Bean
    @ConditionalOnProperty(
            prefix = "spring",
            value = "datasource.driverClassName",
            havingValue = "com.mysql.cj.jdbc.Driver")
    ApplicationRunner applicationRunner(UserRepository userRepository, RoleRepository roleRepository,
                                        @Value("${APP_ADMIN_PASSWORD:}") String adminPassword) {
        return args -> {
            if (userRepository.findByEmail(ADMIN_USER_NAME).isEmpty()) {
                roleRepository.findByName(PredefinedRole.CUSTOMER_ROLE).orElseGet(() -> roleRepository.save(Role.builder()
                        .name(PredefinedRole.CUSTOMER_ROLE)
                        .description("Customer role")
                        .build()));

                roleRepository.findByName(PredefinedRole.BUS_OWNER_ROLE).orElseGet(() -> roleRepository.save(Role.builder()
                        .name(PredefinedRole.BUS_OWNER_ROLE)
                        .description("Bus Owner role")
                        .build()));

                roleRepository.findByName(PredefinedRole.MANAGER_ROLE).orElseGet(() -> roleRepository.save(Role.builder()
                        .name(PredefinedRole.MANAGER_ROLE)
                        .description("Manager role")
                        .build()));

                Role adminRole = roleRepository.findByName(PredefinedRole.ADMIN_ROLE).orElseGet(() -> roleRepository.save(Role.builder()
                        .name(PredefinedRole.ADMIN_ROLE)
                        .description("Admin role")
                        .build()));

                if (adminPassword.isBlank()) {
                    log.info("Set APP_ADMIN_PASSWORD to create the initial administrator");
                    return;
                }

                User user = User.builder()
                        .email(ADMIN_USER_NAME)
                        .firstName("Admin")
                        .lastName("User")
                        .phoneNumber("1234567890")
                        .passwordHash(passwordEncoder.encode(adminPassword))
                        .createdAt(new Timestamp(System.currentTimeMillis()))
                        .status("ACTIVE")
                        .role(adminRole)
                        .build();
                userRepository.save(user);
                log.info("Initial administrator created");
            }
            log.info("Application initialization completed .....");
        };
    }
}