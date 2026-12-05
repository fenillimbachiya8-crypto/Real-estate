package com.luxora.realestate.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity @Table(name = "wishlists", uniqueConstraints = @UniqueConstraint(columnNames = {"user_id", "property_id"}))
@Getter @Setter @NoArgsConstructor
public class Wishlist {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false) @JoinColumn(name = "user_id") private User user;
    @ManyToOne(fetch = FetchType.LAZY, optional = false) @JoinColumn(name = "property_id") private Property property;
}
