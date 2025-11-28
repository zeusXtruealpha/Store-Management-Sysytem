package com.stores.Stores.model;

import java.time.Instant;

import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

@Document("transactions")
public class Transaction {

    @Id
    private String id;

    @NotBlank
    private String productId;

    // S.NO (serial number for receipt/entry)
    private String serialNo;

    // DATE OF RECEIPT (applies mainly for INWARD)
    private Instant dateOfReceipt;

    @NotNull
    private TransactionType type;

    @Min(1)
    private int quantity;

    // CHALLAN NO
    private String challanNo;

    // UNITS (copy from request for traceability)
    private String units;

    // LOCATION (snapshot at time of transaction)
    private String location;

    // REMARKS
    private String remarks;

    @CreatedDate
    private Instant createdAt;

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getProductId() {
        return productId;
    }

    public void setProductId(String productId) {
        this.productId = productId;
    }

    public TransactionType getType() {
        return type;
    }

    public void setType(TransactionType type) {
        this.type = type;
    }

    public int getQuantity() {
        return quantity;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }

    public String getSerialNo() { return serialNo; }
    public void setSerialNo(String serialNo) { this.serialNo = serialNo; }

    public Instant getDateOfReceipt() { return dateOfReceipt; }
    public void setDateOfReceipt(Instant dateOfReceipt) { this.dateOfReceipt = dateOfReceipt; }

    public String getChallanNo() { return challanNo; }
    public void setChallanNo(String challanNo) { this.challanNo = challanNo; }

    public String getUnits() { return units; }
    public void setUnits(String units) { this.units = units; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public String getRemarks() { return remarks; }
    public void setRemarks(String remarks) { this.remarks = remarks; }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Instant createdAt) {
        this.createdAt = createdAt;
    }
}


