package com.example.demoSpringBootJava.dto;

import org.springframework.hateoas.RepresentationModel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CategoryDto extends RepresentationModel<CategoryDto>{
    
    private Integer id;
    private String name;
    
    private Integer parentId; 
    
    private String parentName; 
    
    private List<CategoryDto> children; 
    
}