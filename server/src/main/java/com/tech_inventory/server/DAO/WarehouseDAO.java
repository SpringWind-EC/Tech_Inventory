package com.tech_inventory.server.DAO;

import com.tech_inventory.server.Models.Warehouse;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface WarehouseDAO extends JpaRepository<Warehouse, Integer> {

    Optional<Warehouse> findById(Integer id);

    Optional<Warehouse> findByWarehouseName(String warehouseName);

    Optional<Warehouse> findByAddress(String address);

    List<Warehouse> findAll();

    List<Warehouse> findByWarehouseNameContainingIgnoreCase(String name);

}
