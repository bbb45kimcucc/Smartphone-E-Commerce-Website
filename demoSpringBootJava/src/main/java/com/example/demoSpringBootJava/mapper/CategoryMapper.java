package com.example.demoSpringBootJava.mapper;

import java.util.Optional;

import com.example.demoSpringBootJava.dto.CategoryDto;
import com.example.demoSpringBootJava.entity.Category; // Cần import

public class CategoryMapper {

    // ✅ Cập nhật: Thêm ánh xạ ParentId và ParentName (để dùng trong DTO con)
    public static CategoryDto toDto(Category category) {
        return CategoryDto.builder()
                .id(category.getId())
                .name(category.getName())
                
                // ⭐ Ánh xạ ID của cha (an toàn với Optional)
                .parentId(Optional.ofNullable(category.getParent()).map(Category::getId).orElse(null))
                
                // ⭐ Ánh xạ Tên của cha (an toàn với Optional)
                // Lưu ý: Việc truy cập category.getParent().getName() là an toàn vì parent đã là LAZY 
                // và ta chỉ gọi nó sau khi kiểm tra Optional
                .parentName(Optional.ofNullable(category.getParent()).map(Category::getName).orElse(null))
                
                // CHÚ Ý: Không cần ánh xạ 'children' ở đây, việc này sẽ do Service đảm nhiệm.
                .build();
    }

    public static Category toEntity(CategoryDto dto) {
        // Chỉ ánh xạ các trường cơ bản (Parent và Children sẽ được xử lý trong Service)
        return Category.builder()
                .id(dto.getId())
                .name(dto.getName())
                // Không gán Parent/Children ở đây
                .build();
    }
}