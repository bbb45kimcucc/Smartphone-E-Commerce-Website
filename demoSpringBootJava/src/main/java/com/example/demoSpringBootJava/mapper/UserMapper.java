package com.example.demoSpringBootJava.mapper;

import com.example.demoSpringBootJava.dto.UserDto;
import com.example.demoSpringBootJava.entity.User;

public class UserMapper {
    

      public static UserDto toDTO(User user) {
        if (user == null) return null;
        return new UserDto(
            user.getId(),
            user.getUsername(),
            user.getRole()
        );
    }
}
