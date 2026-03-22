package com.example.demoSpringBootJava.service.impl;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service; // KHÔNG CẦN @Value NỮA
import org.springframework.web.multipart.MultipartFile;

import com.example.demoSpringBootJava.dto.ProductDto;
import com.example.demoSpringBootJava.dto.ProductVariantDto;
import com.example.demoSpringBootJava.entity.Category;
import com.example.demoSpringBootJava.entity.Product;
import com.example.demoSpringBootJava.entity.ProductVariant;
import com.example.demoSpringBootJava.exception.ResourceNotFoundException;
import com.example.demoSpringBootJava.mapper.ProductMapper;
import com.example.demoSpringBootJava.mapper.ProductVariantMapper;
import com.example.demoSpringBootJava.repository.CategoryRepository;
import com.example.demoSpringBootJava.repository.ProductRepository;
import com.example.demoSpringBootJava.repository.ProductVariantRepository;
import com.example.demoSpringBootJava.service.ProductService;

import jakarta.transaction.Transactional;

@Service
@Transactional
public class ProductServiceImpl implements ProductService {

    @Autowired
    private CategoryRepository categoryRepository;

    private final ProductRepository productRepository;
    private final ProductVariantRepository variantRepository;

    // Đơn giản hóa: Thư mục upload sẽ là "uploads" trong thư mục gốc của project
    private final Path uploadDir = Paths.get("uploads").toAbsolutePath().normalize(); // <-- Sửa tại đây

    public ProductServiceImpl(ProductRepository productRepository,
            ProductVariantRepository variantRepository) { // <-- Loại bỏ @Value và tham số String uploadPath
        this.productRepository = productRepository;
        this.variantRepository = variantRepository;
        // Tạo thư mục "uploads" nếu nó chưa tồn tại
        try {
            Files.createDirectories(this.uploadDir);
            System.out.println("Upload directory created at: " + this.uploadDir.toString()); // Log để kiểm tra
        } catch (IOException e) {
            throw new RuntimeException("Could not create upload directory!", e);
        }
    }

    // --- CÁC PHƯƠNG THỨC KHÁC KHÔNG THAY ĐỔI ---
    @Override
    public List<ProductDto> getAllProducts() {
        return productRepository.findByDeletedFalse()
                .stream()
                .map(ProductMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<ProductDto> getDeletedProducts() {
        return productRepository.findByDeletedTrue()
                .stream()
                .map(ProductMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public ProductDto getProductById(Integer id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));

        ProductDto dto = ProductMapper.toDto(product);

        dto.setVariants(
                variantRepository.findByProductId(id)
                        .stream()
                        .map(ProductVariantMapper::toDto)
                        .collect(Collectors.toList())
        );

        return dto;
    }

    @Override
    public ProductDto addProduct(ProductDto productDto) {

        Category category = null;
        if (productDto.getCategoryId() != null) {
            category = categoryRepository.findById(productDto.getCategoryId())
                    .orElseThrow(() -> new ResourceNotFoundException("Category not found"));
        }

        Product product = ProductMapper.toEntity(productDto);
        product.setCategory(category);

        Product saved = productRepository.save(product);

        if (productDto.getVariants() != null) {
            List<ProductVariant> variants = productDto.getVariants().stream()
                    .map(v -> ProductVariantMapper.toEntity(v, saved))
                    .collect(Collectors.toList());
            variantRepository.saveAll(variants);
        }

        return ProductMapper.toDto(saved);
    }

    @Override
    public ProductDto updateProduct(Integer id, ProductDto productDto) {

        Product existing = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));

        existing.setName(productDto.getName());
        existing.setDescription(productDto.getDescription());
        existing.setPrice(productDto.getPrice());
        existing.setQuantity(productDto.getQuantity());
        existing.setImageUrl(productDto.getImageUrl());

        if (productDto.getCategoryId() != null) {
            Category category = categoryRepository.findById(productDto.getCategoryId())
                    .orElseThrow(() -> new ResourceNotFoundException("Category not found"));

            existing.setCategory(category);
        }

        Product saved = productRepository.save(existing);

        ProductDto dto = ProductMapper.toDto(saved);

        return dto;
    }

    @Override
    public void deleteProduct(Integer id) {
        if (!productRepository.existsById(id)) {
            throw new ResourceNotFoundException("Product not found with id: " + id);
        }
        productRepository.deleteById(id);
    }

    @Override
    public List<ProductDto> searchByName(String keyword) {
        return productRepository.findByNameContainingIgnoreCase(keyword)
                .stream()
                .map(ProductMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<ProductVariantDto> getVariantsByProductId(Integer productId) {
        return variantRepository.findByProductId(productId)
                .stream()
                .map(ProductVariantMapper::toDto)
                .collect(Collectors.toList());
    }

    // --- INTERNAL METHODS (Giữ nguyên hoặc xóa nếu không dùng) ---
    public Optional<ProductVariant> findProductVariantByIdInternal(Integer variantId) {
        return variantRepository.findById(variantId);
    }

    public ProductVariant saveProductVariantInternal(ProductVariant variant) {
        return variantRepository.save(variant);
    }

    @Override
    public ProductVariantDto getVariantById(Integer variantId) {
        ProductVariant variant = variantRepository.findById(variantId)
                .orElseThrow(() -> new ResourceNotFoundException("Product Variant not found with id: " + variantId));
        return ProductVariantMapper.toDto(variant);
    }

  @Override
public ProductVariantDto addVariantToProduct(Integer productId, ProductVariantDto variantDto) {
    Product product = productRepository.findById(productId)
            .orElseThrow(() -> new ResourceNotFoundException("Product not found with ID: " + productId));

    // Nếu client gửi "" thì set thành null
    if (variantDto.getImageUrl() != null && variantDto.getImageUrl().trim().isEmpty()) {
        variantDto.setImageUrl(null);
    }

    // Dùng mapper đúng cách
    ProductVariant variant = ProductVariantMapper.toEntity(variantDto, product);

    ProductVariant savedVariant = variantRepository.save(variant);

    return ProductVariantMapper.toDto(savedVariant);
}

    @Override
    public ProductVariantDto updateVariant(Integer variantId, ProductVariantDto variantDto) {
        ProductVariant existingVariant = variantRepository.findById(variantId)
                .orElseThrow(() -> new ResourceNotFoundException("Product Variant not found with id: " + variantId));

        if (variantDto.getColor() != null) {
            existingVariant.setColor(variantDto.getColor());
        }
        if (variantDto.getCapacity() != null) {
            existingVariant.setCapacity(variantDto.getCapacity());
        }
        if (variantDto.getPrice() != null) {
            existingVariant.setPrice(variantDto.getPrice());
        }
        if (variantDto.getStock() != null) {
            existingVariant.setStock(variantDto.getStock());
        }

        // ✅ Chỉ cập nhật ảnh nếu gửi ảnh mới. Không gửi → giữ nguyên.
        if (variantDto.getImageUrl() != null && !variantDto.getImageUrl().trim().isEmpty()) {
            existingVariant.setImageUrl(variantDto.getImageUrl());
        }

        ProductVariant updatedVariant = variantRepository.save(existingVariant);
        return ProductVariantMapper.toDto(updatedVariant);
    }

    @Override
    public void deleteVariant(Integer variantId) {
        if (!variantRepository.existsById(variantId)) {
            throw new ResourceNotFoundException("Product Variant not found with id: " + variantId);
        }
        variantRepository.deleteById(variantId);
    }

    @Override
    public void softDelete(Integer id) {
        Product p = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy sản phẩm"));
        p.setDeleted(true);
        productRepository.save(p);
    }

    @Override
    public void restore(Integer id) {
        Product p = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy sản phẩm"));
        p.setDeleted(false);
        productRepository.save(p);
    }

    @Override
    public void deleteForever(Integer id) {
        productRepository.deleteById(id);
    }

    @Override
    public List<ProductDto> getProductsByCategory(Integer categoryId) {
        List<Product> products = productRepository.findByCategory_Id(categoryId);

        return products.stream()
                .map(ProductMapper::toDto)
                .toList();
    }

    // --- TRIỂN KHAI PHƯƠNG THỨC UPLOAD VARIANT IMAGE (Lưu cục bộ) ---
    @Override
    public String uploadVariantImage(Integer productId, Integer variantId, MultipartFile file) throws IOException {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with ID: " + productId));

        ProductVariant variant = variantRepository.findById(variantId)
                .orElseThrow(() -> new ResourceNotFoundException("Product Variant not found with ID: " + variantId));

        if (!variant.getProduct().getId().equals(productId)) {
            throw new IllegalArgumentException("Variant does not belong to the specified product.");
        }

        if (file.isEmpty()) {
            throw new IOException("Failed to store empty file.");
        }

        String originalFilename = file.getOriginalFilename();
        String fileExtension = "";
        if (originalFilename != null && originalFilename.contains(".")) {
            fileExtension = originalFilename.substring(originalFilename.lastIndexOf("."));
        }
        String uniqueFilename = UUID.randomUUID().toString() + fileExtension;

        // Lưu vào thư mục con "variant-images" bên trong "uploads"
        Path variantImagesDir = this.uploadDir.resolve("variant-images").normalize();
        Files.createDirectories(variantImagesDir); // Đảm bảo thư mục con tồn tại

        Path targetLocation = variantImagesDir.resolve(uniqueFilename);
        Files.copy(file.getInputStream(), targetLocation, StandardCopyOption.REPLACE_EXISTING);

        String fileUrl = "/uploads/variant-images/" + uniqueFilename; // URL tương ứng
        variant.setImageUrl(fileUrl);
        variantRepository.save(variant);

        return fileUrl;
    }
}
