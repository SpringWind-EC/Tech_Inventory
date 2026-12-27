package com.tech_inventory.server.DAO;

import org.springframework.data.jpa.repository.JpaRepository;

import com.tech_inventory.server.Models.Inventory;

public interface InventoryDAO extends JpaRepository<Inventory, Integer> {
    
}
