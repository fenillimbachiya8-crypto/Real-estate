package com.luxora.realestate.entity;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity @Table(name = "properties", indexes = {@Index(columnList = "city"), @Index(columnList = "status")})
@Getter @Setter @NoArgsConstructor
public class Property {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false) private String title;
    @Column(length = 4000) private String description;
    @Column(nullable = false, precision = 15, scale = 2) private BigDecimal price;
    @Column(nullable = false) private String location;
    @Column(nullable = false) private String city;
    @Column(nullable = false) private String propertyType;
    @Enumerated(EnumType.STRING) @Column(nullable = false) private ListingType listingType;
    private int bedrooms;
    private int bathrooms;
    private double area;
    @Column(length = 1000) private String amenities;
    @Enumerated(EnumType.STRING) @Column(nullable = false) private PropertyStatus status = PropertyStatus.AVAILABLE;
    private boolean featured;
    @Column(nullable = false, updatable = false) private LocalDateTime createdAt = LocalDateTime.now();
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "category_id") private Category category;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "agent_id") private User agent;
    @OneToMany(mappedBy = "property", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("id ASC") private List<PropertyImage> images = new ArrayList<>();
}
