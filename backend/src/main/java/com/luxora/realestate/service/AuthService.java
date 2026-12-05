package com.luxora.realestate.service;

import com.luxora.realestate.dto.AuthDtos.*;
import java.util.List;

public interface AuthService {
    AuthResponse register(RegisterRequest r);
    AuthResponse login(LoginRequest r);
    UserDto me(String email);
    UserDto updateProfile(String email, UpdateProfileRequest r);
    List<UserDto> customers();
    List<UserDto> agents();
    UserDto createAgent(AgentRequest r);
    void deleteAgent(Long id);
}
