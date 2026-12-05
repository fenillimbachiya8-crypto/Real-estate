package com.luxora.realestate.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity @Table(name = "inquiries") @Getter @Setter @NoArgsConstructor
public class Inquiry {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false) private String customerName;
    @Column(nullable = false) private String email;
    private String phone;
    @Column(nullable = false, length = 2000) private String message;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "property_id") private Property property;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "user_id") private User user;
    @Enumerated(EnumType.STRING) @Column(nullable = false) private InquiryStatus status = InquiryStatus.NEW;
    @Column(nullable = false, updatable = false) private LocalDateTime createdAt = LocalDateTime.now();
}
