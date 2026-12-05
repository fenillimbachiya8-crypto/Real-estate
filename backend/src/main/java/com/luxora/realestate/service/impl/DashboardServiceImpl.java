package com.luxora.realestate.service.impl;

import com.luxora.realestate.dto.EngagementDtos.*;
import com.luxora.realestate.entity.*;
import com.luxora.realestate.repository.*;
import com.luxora.realestate.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.*;
import java.time.format.TextStyle;
import java.util.*;

@Service @RequiredArgsConstructor @Transactional(readOnly = true)
public class DashboardServiceImpl implements DashboardService {
    private final PropertyRepository properties;
    private final UserRepository users;
    private final InquiryRepository inquiries;
    private final PropertyVisitRepository visits;

    @Override
    public DashboardResponse overview() {
        List<LabelCount> monthly = new ArrayList<>();
        YearMonth now = YearMonth.now();
        for (int i = 5; i >= 0; i--) {
            YearMonth ym = now.minusMonths(i);
            long n = inquiries.countByCreatedAtBetween(ym.atDay(1).atStartOfDay(), ym.plusMonths(1).atDay(1).atStartOfDay());
            monthly.add(new LabelCount(ym.getMonth().getDisplayName(TextStyle.SHORT, Locale.ENGLISH), n));
        }
        List<LabelCount> byType = properties.countByType().stream().map(o -> new LabelCount((String) o[0], (Long) o[1])).toList();
        return new DashboardResponse(properties.count(), properties.countByStatus(PropertyStatus.AVAILABLE),
            properties.countByStatus(PropertyStatus.SOLD), properties.countByStatus(PropertyStatus.RENTED),
            users.countByRole(Role.CUSTOMER), users.countByRole(Role.AGENT), inquiries.count(), inquiries.countByStatus(InquiryStatus.NEW),
            visits.count(), visits.countByStatus(VisitStatus.PENDING), monthly, byType);
    }
}
