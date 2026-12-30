package com.tech_inventory.server.DTO;

import java.time.LocalDateTime;

public record WarehouseRequest (
    Integer id,
    String warehouseName,
    String address,
    Integer inventoryCount,
    Integer capacity,
    LocalDateTime timestamp
){}
