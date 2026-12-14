package com.backend.e_commerce.auth.service;

import com.backend.e_commerce.auth.dto.LoginRequest;
import com.backend.e_commerce.auth.dto.RegisterRequest;
import com.backend.e_commerce.user.dto.UserResponse;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.core.Authentication;

public interface AuthService {

    UserResponse register(RegisterRequest request);

    UserResponse login(LoginRequest request, HttpServletRequest httpRequest, HttpServletResponse httpResponse);

    void logout(HttpServletRequest httpRequest, HttpServletResponse httpResponse);

    UserResponse me(Authentication authentication);
}
