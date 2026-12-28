package com.tech_inventory.server.DAO;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.tech_inventory.server.Models.Inventory;

public interface InventoryDAO extends JpaRepository<Inventory, Integer> {

    Optional<Inventory> findById(Integer id);

    List<Inventory> findByWarehouseId(Integer warehouseId);

    
}
