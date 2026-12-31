package com.tech_inventory.server.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.tech_inventory.server.DAO.InventoryDAO;
import com.tech_inventory.server.DTO.InventoryRequest;
import com.tech_inventory.server.DTO.InventoryResponse;
import com.tech_inventory.server.Models.Inventory;
import com.tech_inventory.server.Exceptions.ResourceNotFoundException;

import java.util.ArrayList;

@Service
public class InventoryService {

    @Autowired
    private InventoryDAO inventoryDAO;

    public List<InventoryResponse> getAllInventory() {
        List<Inventory> items = inventoryDAO.findAll();
        List<InventoryResponse> responses = new ArrayList<>();

        for (Inventory item : items) {
            responses.add(toInventoryResponse(item));
        }
        return responses;
    }

    public List<Inventory> getInventoryByWarehouseId(
            Integer warehouseId) {

        return inventoryDAO.findByWarehouseId(warehouseId);
    }

    public InventoryResponse addInventory(InventoryRequest request) {

        if (request.quantity() < 0) {
            throw new UpdateInventoryException("Quantity cannot be negative");
        }

        if (request.price().compareTo(java.math.BigDecimal.ZERO) < 0) {
            throw new UpdateInventoryException("Price cannot be negative");
        }

        Inventory newInventory = new Inventory();
        newInventory.setProductName(request.productName());
        newInventory.setQuantity(request.quantity());
        newInventory.setDescription(request.description());
        newInventory.setType(request.type());
        newInventory.setPrice(request.price());
        newInventory.setWarehouseId(request.warehouseId());

        try {
            inventoryDAO.save(newInventory);
            return toInventoryResponse(newInventory);
        } catch (Exception e) {
            throw new RuntimeException("Error adding inventory", e);
        }

    }

    public InventoryResponse updateInventory(InventoryRequest request, Integer id) {

        Inventory existingInventory = inventoryDAO.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Inventory not found"));

        if (!existingInventory.getWarehouseId().equals(request.warehouseId())) {
            throw new UpdateInventoryException("Warehouse ID cannot be changed");
        }

        if (request.quantity() < 0) {
            throw new UpdateInventoryException("Quantity cannot be negative");
        }

        if (request.price().compareTo(java.math.BigDecimal.ZERO) < 0) {
            throw new UpdateInventoryException("Price cannot be negative");
        }

        existingInventory.setProductName(request.productName());
        existingInventory.setQuantity(request.quantity());
        existingInventory.setDescription(request.description());
        existingInventory.setType(request.type());
        existingInventory.setPrice(request.price());
        existingInventory.setWarehouseId(request.warehouseId());

        try {
            inventoryDAO.save(existingInventory);
            return toInventoryResponse(existingInventory);
        } catch (Exception e) {
            throw new RuntimeException("Error updating inventory", e);
        }
    }

    public void deleteInventory(Integer id) {
        Inventory existingInventory = inventoryDAO.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Inventory not found"));

        try {
            inventoryDAO.delete(existingInventory);
        } catch (Exception e) {
            throw new RuntimeException("Error deleting inventory", e);
        }
    }

    private InventoryResponse toInventoryResponse(Inventory inventory) {

        return new InventoryResponse(
                inventory.getId(),
                inventory.getProductName(),
                inventory.getQuantity(),
                inventory.getDescription(),
                inventory.getType(),
                inventory.getPrice(),
                inventory.getWarehouseId());
    }

    public static class UpdateInventoryException extends RuntimeException {
        public UpdateInventoryException(String message) {
            super(message);
        }
    }

    public static class InventoryNotFoundException extends RuntimeException {
        public InventoryNotFoundException(String message) {
            super(message);
        }
    }
}
