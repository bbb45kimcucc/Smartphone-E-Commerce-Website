package com.example.demoSpringBootJava.controller;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.Map;
import java.util.UUID; // Cần thiết cho Optional

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.example.demoSpringBootJava.dto.ProductDto;
import com.example.demoSpringBootJava.dto.ProductVariantDto; // Cần thiết cho upload file
import com.example.demoSpringBootJava.exception.ResourceNotFoundException; // 💡 ĐỀ NGHỊ: Thêm CORS để sửa lỗi frontend
import com.example.demoSpringBootJava.repository.ProductRepository;
import com.example.demoSpringBootJava.service.ProductService;

// 💡 ĐỀ XUẤT: Thêm @CrossOrigin để giải quyết lỗi CORS 403/ERR_NETWORK từ frontend
// Nếu frontend chạy trên 3000, hãy thêm @CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/products")
public class ProductController {

    // ❌ Lỗi 1: Dòng import thừa ở đây đã bị xóa.
    private final ProductService productService;
    private final ProductRepository productRepository;

    public ProductController(ProductService productService, ProductRepository productRepository) {
        this.productService = productService;
        this.productRepository = productRepository;
    }

    @GetMapping
    public ResponseEntity<List<ProductDto>> getAllProducts() {
        return ResponseEntity.ok(productService.getAllProducts());
    }

    // Lấy sản phẩm theo ID
    @GetMapping("/{id}")
    public ResponseEntity<ProductDto> getProductById(@PathVariable Integer id) {
        try {
            return ResponseEntity.ok(productService.getProductById(id));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null);
        }
    }

    // Thêm một sản phẩm mới (frontend gửi JSON kèm imageUrl)
    @PostMapping
    public ResponseEntity<ProductDto> addProduct(
            @RequestBody ProductDto productDto) { // Thay đổi @RequestPart thành @RequestBody và nhận trực tiếp ProductDto
        try {
            // Nếu bạn muốn lưu ảnh từ URL đã được upload sẵn qua endpoint /upload-image
            // và URL đó đã có trong productDto.getImageUrl()
            // thì không cần xử lý MultipartFile ở đây nữa.
            // Chỉ cần đảm bảo imageUrl đã được frontend upload và cung cấp.

            ProductDto created = productService.addProduct(productDto);
            return ResponseEntity.status(HttpStatus.CREATED).body(created);

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }

    // Cập nhật sản phẩm theo ID
    @PutMapping("/{id}")
    public ResponseEntity<ProductDto> updateProduct(@PathVariable Integer id,
            @RequestBody ProductDto productDto) {
        try {
            ProductDto updated = productService.updateProduct(id, productDto);
            return ResponseEntity.ok(updated);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null);
        }
    }

    // Xóa sản phẩm
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteProduct(@PathVariable Integer id) {
        try {
            productService.deleteProduct(id);
            return ResponseEntity.ok("Product deleted successfully!");
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Sản phẩm không tồn tại với ID: " + id);
        }
    }

    @PostMapping("/upload-image")
    public ResponseEntity<?> uploadProductImage(@RequestParam("image") MultipartFile imageFile) {
        try {
            if (imageFile == null || imageFile.isEmpty()) {
                return ResponseEntity.badRequest().body(Map.of("message", "Vui lòng chọn một tệp ảnh để tải lên."));
            }

            String fileName = UUID.randomUUID().toString() + "_" + imageFile.getOriginalFilename();
            Path uploadDir = Paths.get("uploads/product-images");
          
            Files.createDirectories(uploadDir);
            Path filePath = uploadDir.resolve(fileName);
            Files.copy(imageFile.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

            String imageUrl = "http://localhost:8080/uploads/" + fileName;
            return ResponseEntity.ok(Map.of("message", "Ảnh tải lên thành công", "imageUrl", imageUrl));
        } catch (IOException e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of("message", "Lỗi khi tải ảnh lên: " + e.getMessage()));
        }
    }

    // Tìm kiếm sản phẩm theo tên
    @GetMapping("/search")
    public ResponseEntity<List<ProductDto>> searchByName(@RequestParam String keyword) {
        return ResponseEntity.ok(productService.searchByName(keyword));
    }

    // --- ENDPOINTS CHO PRODUCT VARIANT (Biến thể) ---
    // Lấy danh sách biến thể sản phẩm theo productId
    // ✅ ENDPOINT NÀY GIẢI QUYẾT LỖI 404 KHI FETCH VARIANT LIST
   @GetMapping("/{productId}/variants")
    public ResponseEntity<List<ProductVariantDto>> getVariantsByProductId(@PathVariable Integer productId) {
        List<ProductVariantDto> variants = productService.getVariantsByProductId(productId);
        return ResponseEntity.ok(variants);
    }

    @PostMapping("/{productId}/variants")
    public ResponseEntity<ProductVariantDto> createVariant(@PathVariable Integer productId,
            @RequestBody ProductVariantDto variantDto) {
        try {
            ProductVariantDto createdVariant = productService.addVariantToProduct(productId, variantDto);
            return new ResponseEntity<>(createdVariant, HttpStatus.CREATED);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null);
        }
    }

    // Endpoint để upload ảnh cho biến thể sản phẩm (gọi Service)
   @PostMapping("/{productId}/variants/{variantId}/upload-image")
public ResponseEntity<?> uploadVariantImage(
        @PathVariable Integer productId,
        @PathVariable Integer variantId,
        @RequestParam("file") MultipartFile file) {
    try {

        String fileName = UUID.randomUUID() + "_" + file.getOriginalFilename();

        Path uploadDir = Paths.get("uploads/variant-images");
        Files.createDirectories(uploadDir);

        Path filePath = uploadDir.resolve(fileName);
        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

        String imageUrl = "http://localhost:8080/uploads/variant-images/" + fileName;

        // Trả URL cho FE
        return ResponseEntity.ok(Map.of("message", "Image uploaded successfully", "imageUrl", imageUrl));

    } catch (Exception e) {
        return ResponseEntity.status(500).body(Map.of("message", e.getMessage()));
    }
}

    @PutMapping("/product-variants/{variantId}")
    public ResponseEntity<ProductVariantDto> updateVariant(@PathVariable Integer variantId,
            @RequestBody ProductVariantDto variantDto) {
        try {
            ProductVariantDto updated = productService.updateVariant(variantId, variantDto);
            return ResponseEntity.ok(updated);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null);
        }
    }
  @GetMapping("/product-variants/{variantId}") // Endpoint này sẽ khớp với /api/product-variants/8 (khi GET)
    public ResponseEntity<ProductVariantDto> getVariantById(@PathVariable Integer variantId) {
        try {
            // Cần có phương thức này trong ProductService để lấy biến thể theo ID
            ProductVariantDto variant = productService.getVariantById(variantId);
            return ResponseEntity.ok(variant);
        } catch (ResourceNotFoundException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }
    @DeleteMapping("/product-variants/{variantId}")
    public ResponseEntity<Void> deleteVariant(@PathVariable Integer variantId) {
        try {
            productService.deleteVariant(variantId);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }

    @GetMapping("/category/{categoryId}")
    public ResponseEntity<List<ProductDto>> getByCategory(@PathVariable Integer categoryId) {
        return ResponseEntity.ok(productService.getProductsByCategory(categoryId));
    }

    @PutMapping("/{id}/soft-delete")
    public ResponseEntity<?> softDelete(@PathVariable Integer id) {
        productService.softDelete(id);
        return ResponseEntity.ok("Đã chuyển sản phẩm vào thùng rác.");
    }

    @PutMapping("/{id}/restore")
    public ResponseEntity<?> restore(@PathVariable Integer id) {
        productService.restore(id);
        return ResponseEntity.ok("Đã khôi phục sản phẩm.");
    }

    @DeleteMapping("/{id}/force-delete")
    public ResponseEntity<?> deleteForever(@PathVariable Integer id) {
        productService.deleteForever(id);
        return ResponseEntity.ok("Đã xóa vĩnh viễn sản phẩm.");
    }

    @GetMapping("/trash")
    public ResponseEntity<List<ProductDto>> getDeletedProducts() {
        return ResponseEntity.ok(productService.getDeletedProducts());
    }

}
