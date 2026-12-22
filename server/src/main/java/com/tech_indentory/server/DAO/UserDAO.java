package com.tech_indentory.server.DAO;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.tech_indentory.server.Models.Users;

public interface UserDAO extends JpaRepository<Users, Integer> {

    Optional<Users> findByUsername(String username);
    
    Optional<Users> findByEmail(String email);

    boolean existsByUsername(String username);

    boolean existsByEmail(String email);
}
