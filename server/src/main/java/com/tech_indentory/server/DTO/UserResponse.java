package com.tech_indentory.server.DTO;

import com.tech_indentory.server.Models.Role;

public record UserResponse (
    Integer id,
    String username,
    String email,
    String name,
    Role role
){
}
