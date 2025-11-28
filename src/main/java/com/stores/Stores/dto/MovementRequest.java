package com.stores.Stores.dto;

import java.time.Instant;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

public class MovementRequest {
    // ITEM CODE used to find product
    @NotBlank
    private String itemCode;
    // QTY
    @Min(1)
    private int quantity;
    // UNITS
    private String units;
    // CHALLAN NO
    private String challanNo;
    // LOCATION
    private String location;
    // REMARKS
    private String remarks;

    // DATE OF RECEIPT (optional; defaults to now if not provided)
    private Instant dateOfReceipt;

    public String getItemCode() { return itemCode; }
    public void setItemCode(String itemCode) { this.itemCode = itemCode; }
    public int getQuantity() { return quantity; }
    public void setQuantity(int quantity) { this.quantity = quantity; }
    public String getUnits() { return units; }
    public void setUnits(String units) { this.units = units; }
    public String getChallanNo() { return challanNo; }
    public void setChallanNo(String challanNo) { this.challanNo = challanNo; }
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    public String getRemarks() { return remarks; }
    public void setRemarks(String remarks) { this.remarks = remarks; }
    public Instant getDateOfReceipt() { return dateOfReceipt; }
    public void setDateOfReceipt(Instant dateOfReceipt) { this.dateOfReceipt = dateOfReceipt; }
}


