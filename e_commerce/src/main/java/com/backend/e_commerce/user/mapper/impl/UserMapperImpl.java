package com.backend.e_commerce.user.mapper.impl;

import com.backend.e_commerce.user.dto.UserResponse;
import com.backend.e_commerce.user.entity.User;
import com.backend.e_commerce.user.mapper.UserMapper;
import org.springframework.stereotype.Component;

@Component
public class UserMapperImpl implements UserMapper {

    @Override
    public UserResponse toResponse(User user) {
        return UserResponse.builder()
                .id(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .role(user.getRole())
                .build();
    }
}
