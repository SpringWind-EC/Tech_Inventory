package com.tech_inventory.server.Service;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.stereotype.Service;

import com.tech_inventory.server.DAO.InventoryDAO;
import com.tech_inventory.server.DTO.DashboardSummaryResponse;
import com.tech_inventory.server.DTO.InventoryResponse;
import com.tech_inventory.server.Models.Inventory;


@Service
public class DashboardService {
    //Items with low stock
    static final int LOW_STOCK_THRESHOLD = 5;
    private final InventoryDAO inventoryDAO;

    public DashboardService(InventoryDAO inventoryDAO) {
        this.inventoryDAO = inventoryDAO;
    }


    public DashboardSummaryResponse getDashboardSummary() {
        //Count sums are calculated by database
        long totalProducts = inventoryDAO.count();

        Long units = inventoryDAO.sumQuantity();
        long totalUnits = (units != null) ? units : 0;

        BigDecimal value = inventoryDAO.sumInventoryValue();
        BigDecimal totalValue = (value != null) ? value : BigDecimal.ZERO;

        // Low stock rows (for alerts table)
        List<InventoryResponse> lowStockItems = inventoryDAO
                .findByQuantityLessThanOrderByQuantityAsc(LOW_STOCK_THRESHOLD)
                .stream()
                .map(this::toInventoryResponse)
                .toList();
        
        return new DashboardSummaryResponse(
            totalProducts,
            totalUnits,
            lowStockItems.size(),
            totalValue,
            lowStockItems
        );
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
