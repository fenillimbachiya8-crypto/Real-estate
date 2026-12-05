package com.luxora.realestate.controller;

import com.luxora.realestate.dto.PageResponse;
import com.luxora.realestate.dto.PropertyDtos.PropertyResponse;
import com.luxora.realestate.entity.*;
import com.luxora.realestate.service.*;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.util.List;

@RestController @RequestMapping("/api/properties") @RequiredArgsConstructor
public class PropertyController {
    private final PropertyService properties;
    private final CategoryService categories;

    @GetMapping({"", "/search"})
    public PageResponse<PropertyResponse> search(
            @RequestParam(required = false) String q, @RequestParam(required = false) BigDecimal minPrice,
            @RequestParam(required = false) BigDecimal maxPrice, @RequestParam(required = false) String type,
            @RequestParam(required = false) ListingType listing, @RequestParam(required = false) Integer bedrooms,
            @RequestParam(required = false) Integer bathrooms, @RequestParam(required = false) PropertyStatus status,
            @RequestParam(required = false) Long categoryId, @RequestParam(required = false) String sort,
            @RequestParam(defaultValue = "0") int page, @RequestParam(defaultValue = "9") int size) {
        return properties.search(q, minPrice, maxPrice, type, listing, bedrooms, bathrooms, status, categoryId, sort, page, size);
    }

    @GetMapping("/featured") public List<PropertyResponse> featured() { return properties.featured(); }
    @GetMapping("/{id}") public PropertyResponse get(@PathVariable Long id) { return properties.get(id); }
}
