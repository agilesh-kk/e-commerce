package com.backend.e_commerce.user.service;

import com.backend.e_commerce.user.dto.UserResponse;
import com.backend.e_commerce.user.entity.Role;
import com.backend.e_commerce.user.entity.User;
import java.util.List;
import java.util.Optional;

public interface UserService {

    Optional<User> findByEmail(String email);

    User getByEmail(String email);

    boolean existsByEmail(String email);

    User createUser(String fullName, String email, String rawPassword, Role role);

    List<UserResponse> getAll();
}
