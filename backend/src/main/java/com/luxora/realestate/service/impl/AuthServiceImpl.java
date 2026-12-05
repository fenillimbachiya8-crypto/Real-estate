package com.luxora.realestate.service.impl;

import com.luxora.realestate.dto.AuthDtos.*;
import com.luxora.realestate.entity.*;
import com.luxora.realestate.exception.*;
import com.luxora.realestate.repository.*;
import com.luxora.realestate.security.JwtService;
import com.luxora.realestate.service.AuthService;
import com.luxora.realestate.util.Mapper;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service @RequiredArgsConstructor @Transactional
public class AuthServiceImpl implements AuthService {
    private final UserRepository users;
    private final PropertyRepository properties;
    private final PasswordEncoder encoder;
    private final AuthenticationManager authManager;
    private final JwtService jwt;

    @Override
    public AuthResponse register(RegisterRequest r) {
        String email = r.email().trim().toLowerCase();
        if (users.existsByEmail(email)) throw new BadRequestException("An account with this email already exists.");
        User u = new User();
        u.setFullName(r.fullName().trim());
        u.setEmail(email);
        u.setPassword(encoder.encode(r.password()));
        u.setPhoneNumber(r.phoneNumber());
        u.setRole(Role.CUSTOMER);
        users.save(u);
        return new AuthResponse(jwt.generate(email, u.getRole().name()), Mapper.user(u));
    }

    @Override
    @Transactional(readOnly = true)
    public AuthResponse login(LoginRequest r) {
        String email = r.email().trim().toLowerCase();
        authManager.authenticate(new UsernamePasswordAuthenticationToken(email, r.password()));
        User u = users.findByEmail(email).orElseThrow(() -> new BadCredentialsException("Invalid credentials"));
        return new AuthResponse(jwt.generate(email, u.getRole().name()), Mapper.user(u));
    }

    @Override @Transactional(readOnly = true)
    public UserDto me(String email) { return Mapper.user(find(email)); }

    @Override
    public UserDto updateProfile(String email, UpdateProfileRequest r) {
        User u = find(email);
        u.setFullName(r.fullName().trim());
        u.setPhoneNumber(r.phoneNumber());
        if (r.newPassword() != null && !r.newPassword().isBlank()) u.setPassword(encoder.encode(r.newPassword()));
        return Mapper.user(u);
    }

    @Override @Transactional(readOnly = true)
    public List<UserDto> customers() { return users.findByRoleOrderByCreatedAtDesc(Role.CUSTOMER).stream().map(Mapper::user).toList(); }

    @Override @Transactional(readOnly = true)
    public List<UserDto> agents() { return users.findByRoleOrderByCreatedAtDesc(Role.AGENT).stream().map(Mapper::user).toList(); }

    @Override
    public UserDto createAgent(AgentRequest r) {
        String email = r.email().trim().toLowerCase();
        if (users.existsByEmail(email)) throw new BadRequestException("An account with this email already exists.");
        User u = new User();
        u.setFullName(r.fullName().trim());
        u.setEmail(email);
        u.setPassword(encoder.encode(r.password()));
        u.setPhoneNumber(r.phoneNumber());
        u.setRole(Role.AGENT);
        return Mapper.user(users.save(u));
    }

    @Override
    public void deleteAgent(Long id) {
        User u = users.findById(id).orElseThrow(() -> new ResourceNotFoundException("Agent not found"));
        if (u.getRole() != Role.AGENT) throw new BadRequestException("Only agents can be removed here.");
        properties.clearAgent(id);
        users.delete(u);
    }

    private User find(String email) {
        return users.findByEmail(email).orElseThrow(() -> new ResourceNotFoundException("User not found"));
    }
}
