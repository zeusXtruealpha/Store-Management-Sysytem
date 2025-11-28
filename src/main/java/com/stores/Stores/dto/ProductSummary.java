package com.stores.Stores.dto;

import java.time.Instant;

public class ProductSummary {
    private String id;
    private String itemCode;
    private String description;
    private String make;
    private String units;
    private String location;
    private int quantity;
    private Instant lastDateOfReceipt; // latest transaction date (any type)

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getItemCode() { return itemCode; }
    public void setItemCode(String itemCode) { this.itemCode = itemCode; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getMake() { return make; }
    public void setMake(String make) { this.make = make; }
    public String getUnits() { return units; }
    public void setUnits(String units) { this.units = units; }
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    public int getQuantity() { return quantity; }
    public void setQuantity(int quantity) { this.quantity = quantity; }
    public Instant getLastDateOfReceipt() { return lastDateOfReceipt; }
    public void setLastDateOfReceipt(Instant lastDateOfReceipt) { this.lastDateOfReceipt = lastDateOfReceipt; }
}


