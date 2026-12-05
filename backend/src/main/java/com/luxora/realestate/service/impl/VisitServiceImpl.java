package com.luxora.realestate.service.impl;

import com.luxora.realestate.dto.EngagementDtos.*;
import com.luxora.realestate.entity.*;
import com.luxora.realestate.exception.*;
import com.luxora.realestate.repository.*;
import com.luxora.realestate.service.VisitService;
import com.luxora.realestate.util.Mapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service @RequiredArgsConstructor @Transactional
public class VisitServiceImpl implements VisitService {
    private final PropertyVisitRepository visits;
    private final PropertyRepository properties;
    private final UserRepository users;

    @Override
    public VisitResponse create(VisitRequest r, String email) {
        PropertyVisit v = new PropertyVisit();
        v.setCustomer(user(email));
        v.setProperty(properties.findById(r.propertyId()).orElseThrow(() -> new ResourceNotFoundException("Property not found")));
        v.setVisitDate(r.visitDate());
        v.setVisitTime(r.visitTime());
        v.setNotes(r.notes());
        return Mapper.visit(visits.save(v));
    }

    @Override @Transactional(readOnly = true)
    public List<VisitResponse> mine(String email) {
        return visits.findByCustomerOrderByVisitDateDescVisitTimeDesc(user(email)).stream().map(Mapper::visit).toList();
    }

    @Override @Transactional(readOnly = true)
    public List<VisitResponse> all() { return visits.findAllByOrderByVisitDateDescVisitTimeDesc().stream().map(Mapper::visit).toList(); }

    @Override
    public VisitResponse updateStatus(Long id, String status) {
        PropertyVisit v = visits.findById(id).orElseThrow(() -> new ResourceNotFoundException("Visit not found"));
        try { v.setStatus(VisitStatus.valueOf(status.toUpperCase())); }
        catch (IllegalArgumentException e) { throw new BadRequestException("Unknown visit status."); }
        return Mapper.visit(v);
    }

    private User user(String email) { return users.findByEmail(email).orElseThrow(() -> new ResourceNotFoundException("User not found")); }
}
