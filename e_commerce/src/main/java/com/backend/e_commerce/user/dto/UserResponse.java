package com.backend.e_commerce.user.dto;

import com.backend.e_commerce.user.entity.Role;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class UserResponse {

    private final Long id;
    private final String fullName;
    private final String email;
    private final Role role;
}
