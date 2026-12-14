package com.backend.e_commerce.user.mapper;

import com.backend.e_commerce.user.dto.UserResponse;
import com.backend.e_commerce.user.entity.User;

public interface UserMapper {

    UserResponse toResponse(User user);
}
