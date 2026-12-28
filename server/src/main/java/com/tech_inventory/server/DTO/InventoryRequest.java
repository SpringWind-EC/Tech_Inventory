package com.tech_inventory.server.DTO;

import java.math.BigDecimal;

public record InventoryRequest (

    String productName,
    Integer quantity,
    String description,
    String type,
    BigDecimal price,
    Integer warehouseId

){
   
}
