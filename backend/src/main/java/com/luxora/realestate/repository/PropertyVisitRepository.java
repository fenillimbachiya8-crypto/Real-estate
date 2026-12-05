package com.luxora.realestate.repository;

import com.luxora.realestate.entity.*;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PropertyVisitRepository extends JpaRepository<PropertyVisit, Long> {
    List<PropertyVisit> findAllByOrderByVisitDateDescVisitTimeDesc();
    List<PropertyVisit> findByCustomerOrderByVisitDateDescVisitTimeDesc(User customer);
    long countByStatus(VisitStatus status);
    void deleteByPropertyId(Long propertyId);
}
