package com.tech_inventory.server.Service;

import com.tech_inventory.server.DAO.WarehouseDAO;
import com.tech_inventory.server.Models.Warehouse;

import java.util.List;

public class WarehouseService {

    private final WarehouseDAO warehouseDAO;

    public WarehouseService(WarehouseDAO warehouseDAO){
        this.warehouseDAO = warehouseDAO;
    }

    public List<Warehouse> getAllWarehouses(){
        return warehouseDAO.findAll();
    }
}
