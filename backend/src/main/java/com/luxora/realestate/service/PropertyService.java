package com.luxora.realestate.service;

import com.luxora.realestate.dto.PageResponse;
import com.luxora.realestate.dto.PropertyDtos.*;
import com.luxora.realestate.entity.*;
import org.springframework.web.multipart.MultipartFile;
import java.math.BigDecimal;
import java.util.List;

public interface PropertyService {
    PageResponse<PropertyResponse> search(String q, BigDecimal minPrice, BigDecimal maxPrice, String type, ListingType listing,
        Integer bedrooms, Integer bathrooms, PropertyStatus status, Long categoryId, String sort, int page, int size);
    List<PropertyResponse> featured();
    PropertyResponse get(Long id);
    PropertyResponse create(PropertyRequest r);
    PropertyResponse update(Long id, PropertyRequest r);
    void delete(Long id);
    PropertyResponse addImages(Long id, List<MultipartFile> files);
    PropertyResponse deleteImage(Long propertyId, Long imageId);
}
