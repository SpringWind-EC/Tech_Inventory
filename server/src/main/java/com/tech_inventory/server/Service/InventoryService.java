package com.tech_inventory.server.Service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.tech_inventory.server.DAO.InventoryDAO;
import com.tech_inventory.server.DTO.InventoryRequest;
import com.tech_inventory.server.DTO.InventoryResponse;
import com.tech_inventory.server.Models.Inventory;

@Service
public class InventoryService {

    private final InventoryDAO inventoryDAO;

    public InventoryService(InventoryDAO inventoryDAO){
        this.inventoryDAO = inventoryDAO;
    }


    public List<Inventory> getInventoryByWarehouseId(
            Integer warehouseId) {

        return inventoryDAO.findByWarehouseId(warehouseId);
    }


    public InventoryResponse addInventory(InventoryRequest request) {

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

    private InventoryResponse toInventoryResponse(Inventory inventory) {

        return new InventoryResponse(
    inventory.getId(),
    inventory.getProductName(),
    inventory.getQuantity(),
    inventory.getDescription(),
    inventory.getType(),
    inventory.getPrice(),
    inventory.getWarehouseId()
        );
    }
}
