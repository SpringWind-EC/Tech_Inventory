package com.tech_inventory.server.Controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.tech_inventory.server.DTO.InventoryRequest;
import com.tech_inventory.server.DTO.InventoryResponse;
import com.tech_inventory.server.Models.Inventory;
import com.tech_inventory.server.Service.InventoryService;

@RestController
@RequestMapping("/api/inventory")
public class InventoryController {

    private final InventoryService inventoryService;

    public InventoryController(InventoryService inventoryService) {
        this.inventoryService = inventoryService;
    }

    @GetMapping("/warehouse/{warehouseId}")
    public ResponseEntity<List<Inventory>> getInventoryByWareHouseId(@PathVariable Integer warehouseId) {
        return ResponseEntity.ok(
                inventoryService.getInventoryByWarehouseId(warehouseId));
    }

    @PostMapping("/add")
    public ResponseEntity<InventoryResponse> addInventory(
            @RequestBody InventoryRequest inventoryRequest) {

        InventoryResponse inventory = inventoryService.addInventory(inventoryRequest);

        return ResponseEntity.status(HttpStatus.CREATED).body(inventory);
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<InventoryResponse> updateInventory(@RequestBody InventoryRequest inventoryRequest,
            @PathVariable Integer id) {
        InventoryResponse updatedInventory = inventoryService.updateInventory(inventoryRequest, id);
        return ResponseEntity.ok(updatedInventory);

    }
}
