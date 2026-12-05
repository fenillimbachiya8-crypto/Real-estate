package com.luxora.realestate.repository;

import com.luxora.realestate.entity.*;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDateTime;
import java.util.List;

public interface InquiryRepository extends JpaRepository<Inquiry, Long> {
    List<Inquiry> findAllByOrderByCreatedAtDesc();
    List<Inquiry> findByUserOrderByCreatedAtDesc(User user);
    long countByStatus(InquiryStatus status);
    long countByCreatedAtBetween(LocalDateTime from, LocalDateTime to);
    void deleteByPropertyId(Long propertyId);
}
