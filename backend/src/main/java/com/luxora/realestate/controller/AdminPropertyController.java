package com.luxora.realestate.controller;

import com.luxora.realestate.dto.PropertyDtos.*;
import com.luxora.realestate.service.PropertyService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.util.List;

@RestController @RequestMapping("/api/admin/properties") @RequiredArgsConstructor
public class AdminPropertyController {
    private final PropertyService properties;

    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    public PropertyResponse create(@Valid @RequestBody PropertyRequest r) { return properties.create(r); }

    @PutMapping("/{id}")
    public PropertyResponse update(@PathVariable Long id, @Valid @RequestBody PropertyRequest r) { return properties.update(id, r); }

    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) { properties.delete(id); }

    @PostMapping(value = "/{id}/images", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public PropertyResponse upload(@PathVariable Long id, @RequestParam("files") List<MultipartFile> files) { return properties.addImages(id, files); }

    @DeleteMapping("/{id}/images/{imageId}")
    public PropertyResponse deleteImage(@PathVariable Long id, @PathVariable Long imageId) { return properties.deleteImage(id, imageId); }
}
