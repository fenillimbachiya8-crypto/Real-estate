package com.luxora.realestate.service.impl;

import com.luxora.realestate.dto.EngagementDtos.*;
import com.luxora.realestate.entity.Category;
import com.luxora.realestate.exception.*;
import com.luxora.realestate.repository.*;
import com.luxora.realestate.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service @RequiredArgsConstructor @Transactional
public class CategoryServiceImpl implements CategoryService {
    private final CategoryRepository categories;
    private final PropertyRepository properties;

    @Override @Transactional(readOnly = true)
    public List<CategoryDto> list() { return categories.findAll().stream().map(this::dto).toList(); }

    @Override
    public CategoryDto create(CategoryRequest r) {
        if (categories.existsByNameIgnoreCase(r.name().trim())) throw new BadRequestException("A category with this name already exists.");
        Category c = new Category();
        c.setName(r.name().trim());
        c.setDescription(r.description());
        return dto(categories.save(c));
    }

    @Override
    public CategoryDto update(Long id, CategoryRequest r) {
        Category c = find(id);
        c.setName(r.name().trim());
        c.setDescription(r.description());
        return dto(c);
    }

    @Override
    public void delete(Long id) {
        Category c = find(id);
        if (properties.countByCategoryId(id) > 0) throw new BadRequestException("This category still has properties. Move them first.");
        categories.delete(c);
    }

    private Category find(Long id) { return categories.findById(id).orElseThrow(() -> new ResourceNotFoundException("Category not found")); }
    private CategoryDto dto(Category c) { return new CategoryDto(c.getId(), c.getName(), c.getDescription(), properties.countByCategoryId(c.getId())); }
}
