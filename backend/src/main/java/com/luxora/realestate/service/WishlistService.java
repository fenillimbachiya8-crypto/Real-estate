package com.luxora.realestate.service;

import com.luxora.realestate.dto.PropertyDtos.PropertyResponse;
import java.util.List;

public interface WishlistService {
    void add(String email, Long propertyId);
    void remove(String email, Long propertyId);
    List<PropertyResponse> list(String email);
}
