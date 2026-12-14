package com.backend.e_commerce.auth.service.impl;

import com.backend.e_commerce.auth.dto.LoginRequest;
import com.backend.e_commerce.auth.dto.RegisterRequest;
import com.backend.e_commerce.auth.service.AuthService;
import com.backend.e_commerce.user.dto.UserResponse;
import com.backend.e_commerce.user.entity.Role;
import com.backend.e_commerce.user.entity.User;
import com.backend.e_commerce.user.mapper.UserMapper;
import com.backend.e_commerce.user.service.UserService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.stereotype.Service;

@Service
public class AuthServiceImpl implements AuthService {

    private final AuthenticationManager authenticationManager;
    private final SecurityContextRepository securityContextRepository;
    private final UserService userService;
    private final UserMapper userMapper;

    public AuthServiceImpl(AuthenticationManager authenticationManager,
            SecurityContextRepository securityContextRepository,
            UserService userService,
            UserMapper userMapper) {
        this.authenticationManager = authenticationManager;
        this.securityContextRepository = securityContextRepository;
        this.userService = userService;
        this.userMapper = userMapper;
    }

    @Override
    public UserResponse register(RegisterRequest request) {
        User user = userService.createUser(request.getFullName(), request.getEmail(), request.getPassword(),
                Role.CUSTOMER);
        return userMapper.toResponse(user);
    }

    @Override
    public UserResponse login(LoginRequest request, HttpServletRequest httpRequest, HttpServletResponse httpResponse) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));

        SecurityContext context = SecurityContextHolder.createEmptyContext();
        context.setAuthentication(authentication);
        SecurityContextHolder.setContext(context);
        securityContextRepository.saveContext(context, httpRequest, httpResponse);

        User user = userService.getByEmail(authentication.getName());
        return userMapper.toResponse(user);
    }

    @Override
    public void logout(HttpServletRequest httpRequest, HttpServletResponse httpResponse) {
        SecurityContextHolder.clearContext();
        securityContextRepository.saveContext(SecurityContextHolder.createEmptyContext(), httpRequest, httpResponse);

        HttpSession session = httpRequest.getSession(false);
        if (session != null) {
            session.invalidate();
        }
    }

    @Override
    public UserResponse me(Authentication authentication) {
        User user = userService.getByEmail(authentication.getName());
        return userMapper.toResponse(user);
    }
}
