package com.luxora.realestate.repository;

import com.luxora.realestate.entity.*;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface PropertyRepository extends JpaRepository<Property, Long>, JpaSpecificationExecutor<Property> {
    long countByStatus(PropertyStatus status);
    long countByCategoryId(Long categoryId);
    List<Property> findByFeaturedTrueAndStatusOrderByCreatedAtDesc(PropertyStatus status);
    @Query("select p.propertyType, count(p) from Property p group by p.propertyType")
    List<Object[]> countByType();
    @Modifying @Query("update Property p set p.agent = null where p.agent.id = :id")
    void clearAgent(@Param("id") Long id);
}
