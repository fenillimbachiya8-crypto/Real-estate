package com.luxora.realestate.util;

import com.luxora.realestate.dto.AuthDtos.UserDto;
import com.luxora.realestate.dto.EngagementDtos.*;
import com.luxora.realestate.dto.PropertyDtos.*;
import com.luxora.realestate.entity.*;
import java.util.*;

public final class Mapper {
    private Mapper() {}

    public static UserDto user(User u) {
        return new UserDto(u.getId(), u.getFullName(), u.getEmail(), u.getPhoneNumber(), u.getRole().name(), u.getCreatedAt());
    }

    public static List<String> split(String s) {
        if (s == null || s.isBlank()) return List.of();
        return Arrays.stream(s.split(",")).map(String::trim).filter(x -> !x.isEmpty()).toList();
    }

    public static PropertyResponse property(Property p) {
        Category c = p.getCategory();
        User a = p.getAgent();
        return new PropertyResponse(p.getId(), p.getTitle(), p.getDescription(), p.getPrice(), p.getLocation(), p.getCity(),
            p.getPropertyType(), p.getListingType(), p.getBedrooms(), p.getBathrooms(), p.getArea(), split(p.getAmenities()),
            p.getStatus(), p.isFeatured(), p.getCreatedAt(), c == null ? null : c.getId(), c == null ? null : c.getName(),
            a == null ? null : a.getId(), a == null ? null : a.getFullName(), a == null ? null : a.getPhoneNumber(),
            p.getImages().stream().map(i -> new ImageDto(i.getId(), i.getImageUrl())).toList());
    }

    public static InquiryResponse inquiry(Inquiry i) {
        Property p = i.getProperty();
        return new InquiryResponse(i.getId(), i.getCustomerName(), i.getEmail(), i.getPhone(), i.getMessage(),
            p == null ? null : p.getId(), p == null ? null : p.getTitle(), i.getStatus().name(), i.getCreatedAt());
    }

    public static VisitResponse visit(PropertyVisit v) {
        return new VisitResponse(v.getId(), v.getCustomer().getId(), v.getCustomer().getFullName(), v.getCustomer().getEmail(),
            v.getProperty().getId(), v.getProperty().getTitle(), v.getVisitDate(), v.getVisitTime(), v.getNotes(), v.getStatus().name());
    }
}
