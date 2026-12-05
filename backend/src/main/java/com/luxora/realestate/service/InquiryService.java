package com.luxora.realestate.service;

import com.luxora.realestate.dto.EngagementDtos.*;
import java.util.List;

public interface InquiryService {
    InquiryResponse create(InquiryRequest r, String emailOrNull);
    List<InquiryResponse> mine(String email);
    List<InquiryResponse> all();
    InquiryResponse updateStatus(Long id, String status);
}
