package com.example.demoSpringBootJava.service;

import java.io.IOException;
import java.util.List;

import org.springframework.web.multipart.MultipartFile;

import com.example.demoSpringBootJava.dto.ProductDto;
import com.example.demoSpringBootJava.dto.ProductVariantDto;
public interface ProductService {

    ProductDto addProduct(ProductDto productDto);

    List<ProductDto> getAllProducts();

    ProductDto getProductById(Integer id);

    ProductDto updateProduct(Integer id, ProductDto productDto);

    void deleteProduct(Integer id);

    List<ProductDto> searchByName(String keyword);

    void deleteVariant(Integer variantId);
// ProductService.java (Interface - Khai báo ĐÚNG)

    ProductVariantDto updateVariant(Integer variantId, ProductVariantDto variantDto);

    List<ProductVariantDto> getVariantsByProductId(Integer productId);

    ProductVariantDto addVariantToProduct(Integer productId, ProductVariantDto variantDto);
 String uploadVariantImage(Integer productId, Integer variantId, MultipartFile file) throws IOException;
    void softDelete(Integer id);

    void restore(Integer id);
    ProductVariantDto getVariantById(Integer variantId); 
    void deleteForever(Integer id);
List<ProductDto> getDeletedProducts();
List<ProductDto> getProductsByCategory(Integer categoryId);


}
