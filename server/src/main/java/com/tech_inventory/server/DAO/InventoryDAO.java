package com.tech_inventory.server.DAO;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.tech_inventory.server.Models.Inventory;

public interface InventoryDAO extends JpaRepository<Inventory, Integer> {

    Optional<Inventory> findById(Integer id);

    List<Inventory> findByWarehouseId(Integer warehouseId);

    @Query("SELECT SUM(i.quantity) FROM Inventory i ")
    Long sumQuantity();

    @Query("SELECT SUM(i.price * i.quantity) FROM Inventory i")
    BigDecimal sumInventoryValue();

    List<Inventory> findByQuantityLessThanOrderByQuantityAsc(Integer threshold);
    
}
