package com.luxora.realestate.dto;

import jakarta.validation.constraints.*;
import java.time.*;
import java.util.List;

public class EngagementDtos {
    public record InquiryRequest(
        @NotBlank @Size(max = 100) String customerName,
        @NotBlank @Email String email,
        @Size(max = 20) String phone,
        @NotBlank @Size(max = 2000) String message,
        Long propertyId) {}
    public record InquiryResponse(Long id, String customerName, String email, String phone, String message,
        Long propertyId, String propertyTitle, String status, LocalDateTime createdAt) {}
    public record VisitRequest(
        @NotNull Long propertyId,
        @NotNull @FutureOrPresent LocalDate visitDate,
        @NotNull LocalTime visitTime,
        @Size(max = 500) String notes) {}
    public record VisitResponse(Long id, Long customerId, String customerName, String customerEmail,
        Long propertyId, String propertyTitle, LocalDate visitDate, LocalTime visitTime, String notes, String status) {}
    public record StatusRequest(@NotBlank String status) {}
    public record CategoryRequest(@NotBlank @Size(max = 100) String name, @Size(max = 500) String description) {}
    public record CategoryDto(Long id, String name, String description, long propertyCount) {}
    public record LabelCount(String label, long count) {}
    public record DashboardResponse(long totalProperties, long availableProperties, long soldProperties,
        long rentedProperties, long totalCustomers, long totalAgents, long totalInquiries, long newInquiries,
        long totalVisits, long pendingVisits, List<LabelCount> monthlyInquiries, List<LabelCount> propertiesByType) {}
}
