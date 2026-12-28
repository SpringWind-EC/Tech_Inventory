package com.tech_inventory.server.Service;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.tech_inventory.server.DAO.UserDAO;
import com.tech_inventory.server.DTO.UpdateProfileRequest;
import com.tech_inventory.server.DTO.UserResponse;
import com.tech_inventory.server.Exceptions.ConflictException;
import com.tech_inventory.server.Exceptions.ResourceNotFoundException;
import com.tech_inventory.server.Models.Role;
import com.tech_inventory.server.Models.Users;


@ExtendWith(MockitoExtension.class)
public class UserServiceTest {

    @Mock
    private UserDAO userDAO;

    @Mock
    private PasswordEncoder passwordEncoder;

    @InjectMocks
    private UserService userService;

    private Users flash;

    // Set up before every test
    @BeforeEach
    public void setUp() {
        flash = new Users();
        flash.setId(1);
        flash.setUsername("flash");
        flash.setEmail("flash@example.com");
        flash.setName("Flash");
        flash.setRole(Role.STAFF);
    }


    @Test 
    void updateProfile_sameEmail_updatesNameWithoutDuplicate() {
        //Arrange
        when(userDAO.findByUsername("flash")).thenReturn(Optional.of(flash));
        when(userDAO.saveAndFlush(any(Users.class))).thenAnswer(invocation -> invocation.getArgument(0));

        UpdateProfileRequest request = new UpdateProfileRequest(" Barry ", "flash@example.com");

        //Act
        UserResponse response = userService.updateProfile("flash", request);

        //Assert
        assertEquals("Barry", response.name());
        assertEquals("flash@example.com", response.email());
        assertEquals("flash", response.username());

        verify(userDAO, never()).existsByEmail(anyString()); // no duplicate check
        verify(userDAO).saveAndFlush(flash); // saved once
    }


    @Test
    void updateProfile_userNotFound_throwsResourceNotFound() {
        //Arrange
        when(userDAO.findByUsername("ghost")).thenReturn(Optional.empty());
        
        UpdateProfileRequest request = new UpdateProfileRequest("Ghost", "ghost@example.com");
        

        //Assert
        assertThrows(ResourceNotFoundException.class, () -> {
            userService.updateProfile("ghost", request);
        });

        verify(userDAO, never()).saveAndFlush(any(Users.class));

    }

    @Test
    void updateProfile_emailTakenByAnotherUser_throwsConflict() {
        //Arrange
        when(userDAO.findByUsername("flash")).thenReturn(Optional.of(flash));
        when(userDAO.existsByEmail("taken@example.com")).thenReturn(true);

        //Act
        UpdateProfileRequest request = new UpdateProfileRequest("Flash", "taken@example.com");

        //Assert
        assertThrows(ConflictException.class, () -> {
            userService.updateProfile("flash", request);
        });

        verify(userDAO, never()).saveAndFlush(any(Users.class));
    }
    
}
