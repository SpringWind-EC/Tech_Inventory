package com.tech_indentory.server.Service;

import java.nio.charset.StandardCharsets;
import java.sql.SQLException;
import java.util.Optional;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.tech_indentory.server.DAO.UserDAO;
import com.tech_indentory.server.DTO.RegisterRequest;
import com.tech_indentory.server.DTO.UpdateProfileRequest;
import com.tech_indentory.server.DTO.UserResponse;
import com.tech_indentory.server.Exceptions.ConflictException;
import com.tech_indentory.server.Exceptions.ResourceNotFoundException;
import com.tech_indentory.server.Models.Role;
import com.tech_indentory.server.Models.Users;

@Service
public class UserService {
    
    private final UserDAO userDAO;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserDAO userDAO, PasswordEncoder passwordEncoder) {
        this.userDAO = userDAO;
        this.passwordEncoder = passwordEncoder;
    }

    public UserResponse register(RegisterRequest request){

        String username = request.username().strip();
        String email = request.email().strip();
        String name = request.name().strip();
        
        if (username.length() < 3 ){
            throw new IllegalArgumentException("Username must be longer than 3 characters");
        }

        if (request.password().getBytes(StandardCharsets.UTF_8).length > 72) {
            throw new IllegalArgumentException(
                    "Password exceeds the 72-byte limit"
            );
        }

        if(userDAO.existsByUsername(username)){
            throw new DuplicateAccountException();
        }
        
        if(userDAO.existsByEmail(email)){
            throw new DuplicateAccountException();
        }

        Users user = new Users();

        user.setUsername(username);
        user.setEmail(email);
        user.setName(name);
        user.setRole(Role.STAFF);

        String hashedPassword =
                passwordEncoder.encode(request.password());
        user.setPassword(hashedPassword);


        try{

            Users savedUser = userDAO.saveAndFlush(user);

            return toUserResponse(savedUser);
        }catch(DataIntegrityViolationException exception){
            
            if (exception.getMostSpecificCause() instanceof SQLException sql
                    && "23505".equals(sql.getSQLState())) {

                throw new DuplicateAccountException();
            }

            throw exception;
        }

        
    }


    public Optional<UserResponse> getCurrentUser(String username) {

        return userDAO.findByUsername(username)
                .map(this::toUserResponse);
    }

    private UserResponse toUserResponse(Users user) {

        return new UserResponse(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getName(),
                user.getRole()
        );
    }
    public static class DuplicateAccountException
            extends RuntimeException {

        public DuplicateAccountException() {
            super("Username or email already exists");
        }
    }

    // Method to update a user profile
    public UserResponse updateProfile(String username, UpdateProfileRequest request) {

        // Locate user
        Users user = userDAO.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        String name = request.name().strip();
        String email = request.email().strip();

        // Check for duplicates
        boolean emailChanged = !email.equalsIgnoreCase(user.getEmail());
        if (emailChanged && userDAO.existsByEmail(email)) {
            throw new ConflictException("Email is already in use");
        }

        // Update
        user.setName(name);
        user.setEmail(email);

        try {
            Users saved = userDAO.saveAndFlush(user);
            return toUserResponse(saved);
        
        } catch (DataIntegrityViolationException exception) {
            throw new ConflictException("Email is already in use");
        }
        
        
    }
}

