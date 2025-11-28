package com.stores.Stores.dto;

import java.time.Instant;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class InwardRequest {
    // S.NO
    private String serialNo;
    // DATE OF RECEIPT
    @NotNull
    private Instant dateOfReceipt;
    // ITEM CODE
    @NotBlank
    private String itemCode;
    // DESCRIPTION OF MATERIALS
    private String description;
    // CHALLAN NO
    private String challanNo;
    // MAKE
    private String make;
    // UNITS
    private String units;
    // QTY
    @Min(1)
    private int quantity;
    // LOCATION
    private String location;
    // REMARKS
    private String remarks;

    public String getSerialNo() { return serialNo; }
    public void setSerialNo(String serialNo) { this.serialNo = serialNo; }
    public Instant getDateOfReceipt() { return dateOfReceipt; }
    public void setDateOfReceipt(Instant dateOfReceipt) { this.dateOfReceipt = dateOfReceipt; }
    public String getItemCode() { return itemCode; }
    public void setItemCode(String itemCode) { this.itemCode = itemCode; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getChallanNo() { return challanNo; }
    public void setChallanNo(String challanNo) { this.challanNo = challanNo; }
    public String getMake() { return make; }
    public void setMake(String make) { this.make = make; }
    public String getUnits() { return units; }
    public void setUnits(String units) { this.units = units; }
    public int getQuantity() { return quantity; }
    public void setQuantity(int quantity) { this.quantity = quantity; }
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    public String getRemarks() { return remarks; }
    public void setRemarks(String remarks) { this.remarks = remarks; }
}


