package com.luxora.realestate.controller;

import com.luxora.realestate.dto.EngagementDtos.CategoryDto;
import com.luxora.realestate.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController @RequestMapping("/api/categories") @RequiredArgsConstructor
public class CategoryController {
    private final CategoryService categories;
    @GetMapping public List<CategoryDto> list() { return categories.list(); }
}
