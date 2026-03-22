package com.example.demoSpringBootJava.config; // Đặt vào một gói config nào đó

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class StaticResourceConfiguration implements WebMvcConfigurer {

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        registry.addResourceHandler("/uploads/**") // Mọi request đến /uploads/ sẽ được xử lý
                .addResourceLocations("file:./uploads/"); // Ánh xạ đến thư mục vật lý ./uploads/
    }
}
