package com.luxora.realestate.controller;

import com.luxora.realestate.dto.AuthDtos.*;
import com.luxora.realestate.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController @RequestMapping("/api/auth") @RequiredArgsConstructor
public class AuthController {
    private final AuthService auth;

    @PostMapping("/register") public AuthResponse register(@Valid @RequestBody RegisterRequest r) { return auth.register(r); }
    @PostMapping("/login") public AuthResponse login(@Valid @RequestBody LoginRequest r) { return auth.login(r); }
    @GetMapping("/me") public UserDto me(@AuthenticationPrincipal UserDetails u) { return auth.me(u.getUsername()); }
    @PutMapping("/me") public UserDto update(@AuthenticationPrincipal UserDetails u, @Valid @RequestBody UpdateProfileRequest r) { return auth.updateProfile(u.getUsername(), r); }
}
