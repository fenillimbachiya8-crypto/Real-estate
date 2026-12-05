package com.luxora.realestate.service.impl;

import com.luxora.realestate.dto.PageResponse;
import com.luxora.realestate.dto.PropertyDtos.*;
import com.luxora.realestate.entity.*;
import com.luxora.realestate.exception.*;
import com.luxora.realestate.repository.*;
import com.luxora.realestate.service.*;
import com.luxora.realestate.util.Mapper;
import jakarta.persistence.criteria.Predicate;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import java.math.BigDecimal;
import java.util.*;

@Service @RequiredArgsConstructor @Transactional
public class PropertyServiceImpl implements PropertyService {
    private final PropertyRepository properties;
    private final CategoryRepository categories;
    private final UserRepository users;
    private final InquiryRepository inquiries;
    private final PropertyVisitRepository visits;
    private final WishlistRepository wishlists;
    private final FileStorageService storage;

    @Override @Transactional(readOnly = true)
    public PageResponse<PropertyResponse> search(String q, BigDecimal minPrice, BigDecimal maxPrice, String type, ListingType listing,
            Integer bedrooms, Integer bathrooms, PropertyStatus status, Long categoryId, String sort, int page, int size) {
        Specification<Property> spec = (root, cq, cb) -> {
            List<Predicate> ps = new ArrayList<>();
            if (q != null && !q.isBlank()) {
                String like = "%" + q.trim().toLowerCase() + "%";
                ps.add(cb.or(cb.like(cb.lower(root.get("location")), like), cb.like(cb.lower(root.get("city")), like),
                    cb.like(cb.lower(root.get("title")), like)));
            }
            if (minPrice != null) ps.add(cb.greaterThanOrEqualTo(root.<BigDecimal>get("price"), minPrice));
            if (maxPrice != null) ps.add(cb.lessThanOrEqualTo(root.<BigDecimal>get("price"), maxPrice));
            if (type != null && !type.isBlank()) ps.add(cb.equal(cb.lower(root.get("propertyType")), type.trim().toLowerCase()));
            if (listing != null) ps.add(cb.equal(root.get("listingType"), listing));
            if (bedrooms != null) ps.add(cb.greaterThanOrEqualTo(root.<Integer>get("bedrooms"), bedrooms));
            if (bathrooms != null) ps.add(cb.greaterThanOrEqualTo(root.<Integer>get("bathrooms"), bathrooms));
            if (status != null) ps.add(cb.equal(root.get("status"), status));
            if (categoryId != null) ps.add(cb.equal(root.get("category").get("id"), categoryId));
            return cb.and(ps.toArray(new Predicate[0]));
        };
        Sort s = switch (sort == null ? "" : sort) {
            case "price_asc" -> Sort.by("price").ascending();
            case "price_desc" -> Sort.by("price").descending();
            case "area_desc" -> Sort.by("area").descending();
            default -> Sort.by("createdAt").descending();
        };
        Pageable pageable = PageRequest.of(Math.max(page, 0), Math.min(Math.max(size, 1), 50), s);
        return PageResponse.of(properties.findAll(spec, pageable).map(Mapper::property));
    }

    @Override @Transactional(readOnly = true)
    public List<PropertyResponse> featured() {
        return properties.findByFeaturedTrueAndStatusOrderByCreatedAtDesc(PropertyStatus.AVAILABLE).stream().map(Mapper::property).toList();
    }

    @Override @Transactional(readOnly = true)
    public PropertyResponse get(Long id) { return Mapper.property(find(id)); }

    @Override
    public PropertyResponse create(PropertyRequest r) {
        Property p = new Property();
        apply(p, r);
        return Mapper.property(properties.save(p));
    }

    @Override
    public PropertyResponse update(Long id, PropertyRequest r) {
        Property p = find(id);
        apply(p, r);
        return Mapper.property(p);
    }

    @Override
    public void delete(Long id) {
        Property p = find(id);
        wishlists.deleteByPropertyId(id);
        visits.deleteByPropertyId(id);
        inquiries.deleteByPropertyId(id);
        properties.delete(p);
    }

    @Override
    public PropertyResponse addImages(Long id, List<MultipartFile> files) {
        Property p = find(id);
        if (files == null || files.isEmpty()) throw new BadRequestException("Choose at least one image.");
        if (p.getImages().size() + files.size() > 12) throw new BadRequestException("A property can have at most 12 images.");
        for (MultipartFile f : files) {
            PropertyImage img = new PropertyImage();
            img.setImageUrl(storage.storeImage(f));
            img.setProperty(p);
            p.getImages().add(img);
        }
        return Mapper.property(properties.saveAndFlush(p));
    }

    @Override
    public PropertyResponse deleteImage(Long propertyId, Long imageId) {
        Property p = find(propertyId);
        boolean removed = p.getImages().removeIf(i -> i.getId().equals(imageId));
        if (!removed) throw new ResourceNotFoundException("Image not found");
        return Mapper.property(p);
    }

    private void apply(Property p, PropertyRequest r) {
        p.setTitle(r.title().trim());
        p.setDescription(r.description());
        p.setPrice(r.price());
        p.setLocation(r.location().trim());
        p.setCity(r.city().trim());
        p.setPropertyType(r.propertyType().trim());
        p.setListingType(r.listingType());
        p.setBedrooms(r.bedrooms());
        p.setBathrooms(r.bathrooms());
        p.setArea(r.area());
        p.setAmenities(r.amenities() == null ? null : String.join(", ", r.amenities().stream().map(String::trim).filter(a -> !a.isEmpty()).toList()));
        if (r.status() != null) p.setStatus(r.status());
        p.setFeatured(Boolean.TRUE.equals(r.featured()));
        p.setCategory(r.categoryId() == null ? null : categories.findById(r.categoryId())
            .orElseThrow(() -> new BadRequestException("Selected category does not exist.")));
        if (r.agentId() == null) p.setAgent(null);
        else {
            User a = users.findById(r.agentId()).orElseThrow(() -> new BadRequestException("Selected agent does not exist."));
            if (a.getRole() != Role.AGENT) throw new BadRequestException("Selected user is not an agent.");
            p.setAgent(a);
        }
    }

    private Property find(Long id) { return properties.findById(id).orElseThrow(() -> new ResourceNotFoundException("Property not found")); }
}
