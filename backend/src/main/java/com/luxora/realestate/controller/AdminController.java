package com.luxora.realestate.controller;

import com.luxora.realestate.dto.AuthDtos.*;
import com.luxora.realestate.dto.EngagementDtos.*;
import com.luxora.realestate.service.*;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController @RequestMapping("/api/admin") @RequiredArgsConstructor
public class AdminController {
    private final DashboardService dashboard;
    private final CategoryService categories;
    private final InquiryService inquiries;
    private final VisitService visits;
    private final AuthService auth;

    @GetMapping("/dashboard") public DashboardResponse dashboard() { return dashboard.overview(); }

    @PostMapping("/categories") @ResponseStatus(HttpStatus.CREATED)
    public CategoryDto createCategory(@Valid @RequestBody CategoryRequest r) { return categories.create(r); }
    @PutMapping("/categories/{id}")
    public CategoryDto updateCategory(@PathVariable Long id, @Valid @RequestBody CategoryRequest r) { return categories.update(id, r); }
    @DeleteMapping("/categories/{id}") @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteCategory(@PathVariable Long id) { categories.delete(id); }

    @GetMapping("/inquiries") public List<InquiryResponse> inquiries() { return inquiries.all(); }
    @PutMapping("/inquiries/{id}")
    public InquiryResponse updateInquiry(@PathVariable Long id, @Valid @RequestBody StatusRequest r) { return inquiries.updateStatus(id, r.status()); }

    @GetMapping("/visits") public List<VisitResponse> visits() { return visits.all(); }
    @PutMapping("/visits/{id}")
    public VisitResponse updateVisit(@PathVariable Long id, @Valid @RequestBody StatusRequest r) { return visits.updateStatus(id, r.status()); }

    @GetMapping("/customers") public List<UserDto> customers() { return auth.customers(); }
    @GetMapping("/agents") public List<UserDto> agents() { return auth.agents(); }
    @PostMapping("/agents") @ResponseStatus(HttpStatus.CREATED)
    public UserDto createAgent(@Valid @RequestBody AgentRequest r) { return auth.createAgent(r); }
    @DeleteMapping("/agents/{id}") @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteAgent(@PathVariable Long id) { auth.deleteAgent(id); }
}
