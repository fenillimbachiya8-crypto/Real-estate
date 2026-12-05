package com.luxora.realestate.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.time.LocalTime;

@Entity @Table(name = "property_visits") @Getter @Setter @NoArgsConstructor
public class PropertyVisit {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false) @JoinColumn(name = "customer_id") private User customer;
    @ManyToOne(fetch = FetchType.LAZY, optional = false) @JoinColumn(name = "property_id") private Property property;
    @Column(nullable = false) private LocalDate visitDate;
    @Column(nullable = false) private LocalTime visitTime;
    @Column(length = 500) private String notes;
    @Enumerated(EnumType.STRING) @Column(nullable = false) private VisitStatus status = VisitStatus.PENDING;
}
