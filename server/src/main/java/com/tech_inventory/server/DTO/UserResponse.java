package com.tech_inventory.server.DTO;

import com.tech_inventory.server.Models.Role;

public record UserResponse (
    Integer id,
    String username,
    String email,
    String name,
    Role role
){
}
