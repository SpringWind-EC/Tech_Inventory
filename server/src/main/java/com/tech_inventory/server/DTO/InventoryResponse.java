package com.tech_inventory.server.DTO;

import java.math.BigDecimal;

public record InventoryResponse (
    Integer id,
    String productName,
    Integer quantity,
    String description,
    String type,
    BigDecimal price,
    Integer warehouseId
) {
    
}
