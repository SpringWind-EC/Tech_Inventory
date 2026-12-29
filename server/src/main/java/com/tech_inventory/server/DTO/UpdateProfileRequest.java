package com.tech_inventory.server.DTO;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;


// DTO for updating user profile information, including name and email
// User's cannot promote themselves to admin through this DTO
public record UpdateProfileRequest(
    @NotBlank(message="Name is required")
    @Size(max=100, message="Name must be 100 characters or fewer")
    String name,
    
    @NotBlank(message="Email is required")
    @Email(message="Email must be valid")
    @Size(max=100, message="Email must be 100 characters or fewer")
    String email
) {

}
