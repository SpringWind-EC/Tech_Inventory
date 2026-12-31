package com.tech_inventory.server.Controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.ExceptionHandler;

import com.tech_inventory.server.Service.InventoryService.UpdateInventoryException;
import com.tech_inventory.server.DTO.InventoryRequest;
import com.tech_inventory.server.DTO.InventoryResponse;
import com.tech_inventory.server.Models.Inventory;
import com.tech_inventory.server.Service.InventoryService;
import com.tech_inventory.server.Service.InventoryService.UpdateInventoryException;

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

    @GetMapping
    public ResponseEntity<List<InventoryResponse>> getAllInventory() {
        return ResponseEntity.ok(inventoryService.getAllInventory());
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

        return ResponseEntity.status(HttpStatus.OK).body(updatedInventory);

    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Void> deleteInventory(@PathVariable Integer id) {
        inventoryService.deleteInventory(id);
        return ResponseEntity.noContent().build();
    }

    @ExceptionHandler(UpdateInventoryException.class)
    public ResponseEntity<Map<String, String>> handleInvalidInventory(
            UpdateInventoryException exception) {

        return ResponseEntity
                .status(HttpStatus.BAD_REQUEST)
                .body(Map.of("message", exception.getMessage()));
    }


}
