package com.luxora.realestate.controller;

import com.luxora.realestate.dto.EngagementDtos.*;
import com.luxora.realestate.dto.PropertyDtos.PropertyResponse;
import com.luxora.realestate.service.*;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController @RequestMapping("/api") @RequiredArgsConstructor
public class EngagementController {
    private final InquiryService inquiries;
    private final VisitService visits;
    private final WishlistService wishlist;

    @PostMapping("/inquiries") @ResponseStatus(HttpStatus.CREATED)
    public InquiryResponse inquire(@Valid @RequestBody InquiryRequest r, @AuthenticationPrincipal UserDetails u) {
        return inquiries.create(r, u == null ? null : u.getUsername());
    }
    @GetMapping("/inquiries/mine") public List<InquiryResponse> myInquiries(@AuthenticationPrincipal UserDetails u) { return inquiries.mine(u.getUsername()); }

    @PostMapping("/visits") @ResponseStatus(HttpStatus.CREATED)
    public VisitResponse book(@Valid @RequestBody VisitRequest r, @AuthenticationPrincipal UserDetails u) { return visits.create(r, u.getUsername()); }
    @GetMapping("/visits/mine") public List<VisitResponse> myVisits(@AuthenticationPrincipal UserDetails u) { return visits.mine(u.getUsername()); }

    @PostMapping("/wishlist/{propertyId}") @ResponseStatus(HttpStatus.NO_CONTENT)
    public void add(@PathVariable Long propertyId, @AuthenticationPrincipal UserDetails u) { wishlist.add(u.getUsername(), propertyId); }
    @GetMapping("/wishlist") public List<PropertyResponse> wishlist(@AuthenticationPrincipal UserDetails u) { return wishlist.list(u.getUsername()); }
    @DeleteMapping("/wishlist/{propertyId}") @ResponseStatus(HttpStatus.NO_CONTENT)
    public void remove(@PathVariable Long propertyId, @AuthenticationPrincipal UserDetails u) { wishlist.remove(u.getUsername(), propertyId); }
}
