package com.luxora.realestate.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity @Table(name = "property_images") @Getter @Setter @NoArgsConstructor
public class PropertyImage {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 500) private String imageUrl;
    @ManyToOne(fetch = FetchType.LAZY, optional = false) @JoinColumn(name = "property_id") private Property property;
}
