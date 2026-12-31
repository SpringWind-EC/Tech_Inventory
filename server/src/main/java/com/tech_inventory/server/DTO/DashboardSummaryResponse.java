package com.tech_inventory.server.DTO;

import java.math.BigDecimal;
import java.util.List;

public record DashboardSummaryResponse (
    long totalProducts,
    long totalUnits,
    long lowStockCount,
    BigDecimal totalValue,
    List<InventoryResponse> lowStockItems
) {}
 