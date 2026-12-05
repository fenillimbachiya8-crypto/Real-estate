package com.luxora.realestate.service;

import com.luxora.realestate.dto.EngagementDtos.*;
import java.util.List;

public interface VisitService {
    VisitResponse create(VisitRequest r, String email);
    List<VisitResponse> mine(String email);
    List<VisitResponse> all();
    VisitResponse updateStatus(Long id, String status);
}
