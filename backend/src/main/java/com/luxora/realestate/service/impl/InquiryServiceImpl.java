package com.luxora.realestate.service.impl;

import com.luxora.realestate.dto.EngagementDtos.*;
import com.luxora.realestate.entity.*;
import com.luxora.realestate.exception.*;
import com.luxora.realestate.repository.*;
import com.luxora.realestate.service.InquiryService;
import com.luxora.realestate.util.Mapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service @RequiredArgsConstructor @Transactional
public class InquiryServiceImpl implements InquiryService {
    private final InquiryRepository inquiries;
    private final PropertyRepository properties;
    private final UserRepository users;

    @Override
    public InquiryResponse create(InquiryRequest r, String email) {
        Inquiry i = new Inquiry();
        i.setCustomerName(r.customerName().trim());
        i.setEmail(r.email().trim());
        i.setPhone(r.phone());
        i.setMessage(r.message().trim());
        if (r.propertyId() != null) i.setProperty(properties.findById(r.propertyId()).orElseThrow(() -> new ResourceNotFoundException("Property not found")));
        if (email != null) i.setUser(users.findByEmail(email).orElse(null));
        return Mapper.inquiry(inquiries.save(i));
    }

    @Override @Transactional(readOnly = true)
    public List<InquiryResponse> mine(String email) {
        User u = users.findByEmail(email).orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return inquiries.findByUserOrderByCreatedAtDesc(u).stream().map(Mapper::inquiry).toList();
    }

    @Override @Transactional(readOnly = true)
    public List<InquiryResponse> all() { return inquiries.findAllByOrderByCreatedAtDesc().stream().map(Mapper::inquiry).toList(); }

    @Override
    public InquiryResponse updateStatus(Long id, String status) {
        Inquiry i = inquiries.findById(id).orElseThrow(() -> new ResourceNotFoundException("Inquiry not found"));
        try { i.setStatus(InquiryStatus.valueOf(status.toUpperCase())); }
        catch (IllegalArgumentException e) { throw new BadRequestException("Unknown inquiry status."); }
        return Mapper.inquiry(i);
    }
}
