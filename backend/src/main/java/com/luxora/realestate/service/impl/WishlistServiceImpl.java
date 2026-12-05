package com.luxora.realestate.service.impl;

import com.luxora.realestate.dto.PropertyDtos.PropertyResponse;
import com.luxora.realestate.entity.*;
import com.luxora.realestate.exception.*;
import com.luxora.realestate.repository.*;
import com.luxora.realestate.service.WishlistService;
import com.luxora.realestate.util.Mapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service @RequiredArgsConstructor @Transactional
public class WishlistServiceImpl implements WishlistService {
    private final WishlistRepository wishlists;
    private final PropertyRepository properties;
    private final UserRepository users;

    @Override
    public void add(String email, Long propertyId) {
        User u = user(email);
        if (wishlists.existsByUserIdAndPropertyId(u.getId(), propertyId)) return;
        Wishlist w = new Wishlist();
        w.setUser(u);
        w.setProperty(properties.findById(propertyId).orElseThrow(() -> new ResourceNotFoundException("Property not found")));
        wishlists.save(w);
    }

    @Override
    public void remove(String email, Long propertyId) { wishlists.deleteByUserIdAndPropertyId(user(email).getId(), propertyId); }

    @Override @Transactional(readOnly = true)
    public List<PropertyResponse> list(String email) {
        return wishlists.findByUserOrderByIdDesc(user(email)).stream().map(w -> Mapper.property(w.getProperty())).toList();
    }

    private User user(String email) { return users.findByEmail(email).orElseThrow(() -> new ResourceNotFoundException("User not found")); }
}
