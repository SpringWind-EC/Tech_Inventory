package com.tech_inventory.server.Service;

import java.math.BigDecimal;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import static org.mockito.ArgumentMatchers.anyInt;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import org.mockito.junit.jupiter.MockitoExtension;

import com.tech_inventory.server.DAO.InventoryDAO;
import com.tech_inventory.server.DTO.DashboardSummaryResponse;
import com.tech_inventory.server.DTO.InventoryResponse;
import com.tech_inventory.server.Models.Inventory;

@ExtendWith(MockitoExtension.class)
public class DashboardServiceTest {
    @Mock
    private InventoryDAO inventoryDAO;


    @InjectMocks
    private DashboardService dashboardService;

    //test inventory item
    private Inventory buildItem(Integer id, String name, Integer quantity, String price) {
        Inventory item = new Inventory();
        item.setId(id);
        item.setProductName(name);
        item.setQuantity(quantity);
        item.setPrice(new BigDecimal(price));
        item.setDescription("");
        item.setWarehouseId(id);
        return item;
    }


    @Test
    void getDashboardSummary_returnsTotalsAndLowStockItems() {
        // Arrange
        Inventory gpu = buildItem(1, "RTX 4070", 2, "599.99");
        Inventory ssd = buildItem(2, "Samsung SSD", 1, "149.99");
        BigDecimal value = new BigDecimal("15000.00");

        when(inventoryDAO.count()).thenReturn(10L);
        when(inventoryDAO.sumQuantity()).thenReturn(12L);
        when(inventoryDAO.sumInventoryValue()).thenReturn(value);
        when(inventoryDAO.findByQuantityLessThanOrderByQuantityAsc(anyInt())).thenReturn(List.of(gpu, ssd));

        //Act
        DashboardSummaryResponse summary = dashboardService.getDashboardSummary();


        // Assert
        assertEquals(10L, summary.totalProducts());
        assertEquals(12L, summary.totalUnits());
        assertEquals(new BigDecimal("15000.00"), summary.totalValue());
        assertEquals(2, summary.lowStockItems().size());
        assertEquals("RTX 4070", summary.lowStockItems().get(0).productName());
        assertEquals("Samsung SSD", summary.lowStockItems().get(1).productName());

        InventoryResponse first = summary.lowStockItems().get(0);

        assertEquals(gpu.getProductName(), first.productName());
        assertEquals(gpu.getQuantity(), first.quantity());
        assertEquals(gpu.getPrice(), first.price());
        assertEquals(2, summary.lowStockCount());
    }
    
    @Test
    void getDashboardSummary_emptyTable_returnsZeros() {
        // ---------- Arrange ----------
        when(inventoryDAO.count()).thenReturn(0L);
        when(inventoryDAO.sumQuantity()).thenReturn(null);
        when(inventoryDAO.sumInventoryValue()).thenReturn(null);
        when(inventoryDAO.findByQuantityLessThanOrderByQuantityAsc(anyInt())).thenReturn(List.of());

        // ---------- Act ----------
        DashboardSummaryResponse summary = dashboardService.getDashboardSummary();

        // ---------- Assert ----------
        assertEquals(0L, summary.totalUnits());
        assertEquals(BigDecimal.ZERO, summary.totalValue());
        assertEquals(0, summary.lowStockCount());
        assertTrue(summary.lowStockItems().isEmpty());
    }

    @Test
    void getDashboardSummary_usesLowStockThreshold() {
        // ---------- Arrange ----------
        when(inventoryDAO.findByQuantityLessThanOrderByQuantityAsc(DashboardService.LOW_STOCK_THRESHOLD))
                .thenReturn(List.of(buildItem(1, "RTX 4070", 2, "599.99")));

        // ---------- Act ----------
        DashboardSummaryResponse summary = dashboardService.getDashboardSummary();

        // ---------- Assert ----------
        assertEquals(1, summary.lowStockItems().size());
        assertEquals(summary.lowStockItems().size(), summary.lowStockCount());
        verify(inventoryDAO).findByQuantityLessThanOrderByQuantityAsc(DashboardService.LOW_STOCK_THRESHOLD);
    }
}
