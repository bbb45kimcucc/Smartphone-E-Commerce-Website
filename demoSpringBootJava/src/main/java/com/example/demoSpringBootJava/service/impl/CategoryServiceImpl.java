package com.example.demoSpringBootJava.service.impl;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.example.demoSpringBootJava.dto.CategoryDto;
import com.example.demoSpringBootJava.entity.Category;
import com.example.demoSpringBootJava.mapper.CategoryMapper;
import com.example.demoSpringBootJava.repository.CategoryRepository;
import com.example.demoSpringBootJava.service.CategoryService;

import jakarta.transaction.Transactional; // Cần import

@Service
@Transactional
public class CategoryServiceImpl implements CategoryService {

    private final CategoryRepository categoryRepository;

    public CategoryServiceImpl(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    // --- CẬP NHẬT LOGIC LƯU VÀ CẬP NHẬT ---
    
    // ⭐ Xử lý thêm mới danh mục (bao gồm cả danh mục cha)
    @Override
    public CategoryDto addCategory(CategoryDto categoryDto) {
        Category category = CategoryMapper.toEntity(categoryDto);

        // ✅ Gán danh mục cha (nếu parentId được cung cấp)
        if (categoryDto.getParentId() != null) {
            Category parent = categoryRepository.findById(categoryDto.getParentId())
                .orElseThrow(() -> new RuntimeException("Parent Category not found with id: " + categoryDto.getParentId()));
            category.setParent(parent);
        } else {
            category.setParent(null); // Đảm bảo là danh mục cấp 1
        }

        Category saved = categoryRepository.save(category);
        
        // Sử dụng phương thức ánh xạ có hỗ trợ đệ quy cho DTO
        return mapToDtoWithChildren(saved); 
    }

    // ⭐ Lấy tất cả danh mục (Hiển thị phân cấp 2 cấp)
    @Override
    public List<CategoryDto> getAllCategories() {
        // Chỉ tìm các danh mục gốc (cấp 1) có parent_id là NULL
        List<Category> rootCategories = categoryRepository.findByParentIsNull(); 

        return rootCategories.stream()
                // Map từng danh mục gốc và lồng danh mục con vào
                .map(this::mapToDtoWithChildren)
                .collect(Collectors.toList());
    }
    
    // ⭐ Lấy danh mục theo ID
    @Override
    public CategoryDto getCategoryById(Integer id) {
        Category c = categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category not found with id: " + id));
        // Trả về DTO có bao gồm danh mục con
        return mapToDtoWithChildren(c); 
    }

    // ⭐ Xử lý cập nhật danh mục (bao gồm cả danh mục cha)
    @Override
    public CategoryDto updateCategory(Integer id, CategoryDto categoryDto) {
        Category existing = categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category not found with id: " + id));
        
        // 1. Cập nhật tên
        existing.setName(categoryDto.getName());
        
        // 2. Cập nhật Danh mục cha
        if (categoryDto.getParentId() != null) {
            // Kiểm tra tránh tự tham chiếu (gán cha là chính nó)
            if (categoryDto.getParentId().equals(id)) {
                throw new IllegalArgumentException("Category cannot be its own parent.");
            }
            Category parent = categoryRepository.findById(categoryDto.getParentId())
                .orElseThrow(() -> new RuntimeException("Parent Category not found with id: " + categoryDto.getParentId()));
            existing.setParent(parent);
        } else {
            existing.setParent(null); // Cập nhật thành danh mục cấp 1
        }
        
        Category updated = categoryRepository.save(existing);
        return mapToDtoWithChildren(updated);
    }

    // --- CÁC PHƯƠNG THỨC KHÁC (Giữ nguyên) ---

    @Override
    public void deleteCategory(Integer id) {
        if (!categoryRepository.existsById(id)) {
            throw new RuntimeException("Category not found with id: " + id);
        }
        categoryRepository.deleteById(id);
    }

    @Override
    public List<CategoryDto> searchByName(String keyword) {
        // Lưu ý: searchByName hiện tại sẽ trả về danh sách phẳng
        return categoryRepository.findByNameContainingIgnoreCase(keyword)
                .stream()
                .map(CategoryMapper::toDto) // Có thể cần thay thế bằng mapToDtoWithChildren nếu muốn phân cấp
                .collect(Collectors.toList());
    }
    
    // --- PHƯƠNG THỨC HỖ TRỢ ĐỆ QUY (Mapping 2 cấp) ---

    /**
     * Ánh xạ Category Entity sang DTO, bao gồm cả danh mục con (chỉ 1 cấp)
     * Đây là phiên bản chỉ lấy 2 cấp (Cha -> Con)
     */
    private CategoryDto mapToDtoWithChildren(Category category) {
        // Ánh xạ các thuộc tính cơ bản
        CategoryDto dto = CategoryMapper.toDto(category);
        
        // Lấy ParentId từ Entity (sử dụng Optional để an toàn)
        dto.setParentId(Optional.ofNullable(category.getParent()).map(Category::getId).orElse(null));

        // Lấy danh sách con (Cấp 2)
        if (category.getChildren() != null && !category.getChildren().isEmpty()) {
            List<CategoryDto> childrenDtos = category.getChildren().stream()
                // Ánh xạ các danh mục con, nhưng KHÔNG cần lặp đệ quy sâu hơn 
                // vì ta chỉ muốn 2 cấp (nên gọi CategoryMapper::toDto thay vì mapToDtoWithChildren)
                .map(CategoryMapper::toDto)
                .collect(Collectors.toList());
            
            dto.setChildren(childrenDtos);
        }

        return dto;
    }

    @Override
public List<CategoryDto> getSubCategories() {
    return categoryRepository.findByParentIsNotNull()
            .stream()
            .map(CategoryMapper::toDto)
            .toList();
}

}