package com.luxora.realestate.dto;

import jakarta.validation.constraints.*;
import java.time.LocalDateTime;

public class AuthDtos {
    public record RegisterRequest(
        @NotBlank @Size(max = 100) String fullName,
        @NotBlank @Email String email,
        @NotBlank @Size(min = 8, max = 72, message = "Password must be 8 to 72 characters") String password,
        @Size(max = 20) String phoneNumber) {}
    public record LoginRequest(@NotBlank @Email String email, @NotBlank String password) {}
    public record UpdateProfileRequest(
        @NotBlank @Size(max = 100) String fullName,
        @Size(max = 20) String phoneNumber,
        @Size(min = 8, max = 72, message = "Password must be 8 to 72 characters") String newPassword) {}
    public record AgentRequest(
        @NotBlank String fullName, @NotBlank @Email String email,
        @Size(max = 20) String phoneNumber, @NotBlank @Size(min = 8, max = 72) String password) {}
    public record UserDto(Long id, String fullName, String email, String phoneNumber, String role, LocalDateTime createdAt) {}
    public record AuthResponse(String token, UserDto user) {}
}
