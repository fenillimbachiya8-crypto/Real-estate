package com.luxora.realestate.service;

import com.luxora.realestate.dto.EngagementDtos.*;
import java.util.List;

public interface CategoryService {
    List<CategoryDto> list();
    CategoryDto create(CategoryRequest r);
    CategoryDto update(Long id, CategoryRequest r);
    void delete(Long id);
}
