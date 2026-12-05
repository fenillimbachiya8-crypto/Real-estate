package com.luxora.realestate.dto;

import com.luxora.realestate.entity.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public class PropertyDtos {
    public record PropertyRequest(
        @NotBlank @Size(max = 200) String title,
        @Size(max = 4000) String description,
        @NotNull @Positive BigDecimal price,
        @NotBlank String location,
        @NotBlank String city,
        @NotBlank String propertyType,
        @NotNull ListingType listingType,
        @NotNull @Min(0) Integer bedrooms,
        @NotNull @Min(0) Integer bathrooms,
        @NotNull @Positive Double area,
        List<String> amenities,
        PropertyStatus status,
        Boolean featured,
        Long categoryId,
        Long agentId) {}
    public record ImageDto(Long id, String url) {}
    public record PropertyResponse(
        Long id, String title, String description, BigDecimal price, String location, String city,
        String propertyType, ListingType listingType, int bedrooms, int bathrooms, double area,
        List<String> amenities, PropertyStatus status, boolean featured, LocalDateTime createdAt,
        Long categoryId, String categoryName, Long agentId, String agentName, String agentPhone,
        List<ImageDto> images) {}
}
