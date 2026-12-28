package com.tech_inventory.server.Controller;

import java.security.Principal;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.tech_inventory.server.DAO.UserDAO;
import com.tech_inventory.server.DTO.UpdateProfileRequest;
import com.tech_inventory.server.DTO.UserResponse;
import com.tech_inventory.server.Service.UserService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/users")
public class UserController {
    private final UserDAO userDAO;

    private final UserService userService;

    public UserController(UserDAO userDAO, UserService userService) {
        this.userDAO = userDAO;
        this.userService = userService;
    }

    @PutMapping("/profile")
    public ResponseEntity<UserResponse> updateProfile(
        @Valid @RequestBody UpdateProfileRequest updateProfileRequest,
        Principal principal
    ) {
        UserResponse updatedUser = userService.updateProfile(principal.getName(), updateProfileRequest);
        return ResponseEntity.ok(updatedUser);  
    }
}
