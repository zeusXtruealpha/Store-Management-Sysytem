package com.stores.Stores.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestParam;

import com.stores.Stores.dto.InwardRequest;
import com.stores.Stores.dto.MovementRequest;
import com.stores.Stores.model.Transaction;
import com.stores.Stores.model.TransactionType;
import com.stores.Stores.service.ProductService;
import com.stores.Stores.service.TransactionService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/transactions")
@Validated
public class TransactionController {

    private final TransactionService transactionService;
    private final ProductService productService;

    public TransactionController(TransactionService transactionService, ProductService productService) {
        this.transactionService = transactionService;
        this.productService = productService;
    }

    @GetMapping
    public List<Transaction> list() {
        return transactionService.findAll();
    }

    @GetMapping("/product/{productId}")
    public List<Transaction> byProduct(@PathVariable String productId) {
        return transactionService.findByProduct(productId);
    }

    // Dashboards by type
    @GetMapping("/inward")
    public List<Transaction> allInward(
        @RequestParam(required = false) String from,
        @RequestParam(required = false) String to
    ) {
        if (from != null && to != null) {
            return transactionService.findByTypeAndDateRange(TransactionType.INWARD, java.time.Instant.parse(from), java.time.Instant.parse(to));
        }
        return transactionService.findByType(TransactionType.INWARD);
    }
    @GetMapping("/outward")
    public List<Transaction> allOutward(
        @RequestParam(required = false) String from,
        @RequestParam(required = false) String to
    ) {
        if (from != null && to != null) {
            return transactionService.findByTypeAndDateRange(TransactionType.OUTWARD, java.time.Instant.parse(from), java.time.Instant.parse(to));
        }
        return transactionService.findByType(TransactionType.OUTWARD);
    }
    @GetMapping("/damaged")
    public List<Transaction> allDamaged(
        @RequestParam(required = false) String from,
        @RequestParam(required = false) String to
    ) {
        if (from != null && to != null) {
            return transactionService.findByTypeAndDateRange(TransactionType.DAMAGED, java.time.Instant.parse(from), java.time.Instant.parse(to));
        }
        return transactionService.findByType(TransactionType.DAMAGED);
    }

    // Inward creates/updates product and records transaction (JSON body)
    @PostMapping("/inward")
    public ResponseEntity<Transaction> inward(@Valid @RequestBody InwardRequest req) {
        Transaction tx = transactionService.recordInwardByItemDetails(
            req.getItemCode(), req.getDescription(), req.getMake(), req.getUnits(), req.getLocation(),
            req.getQuantity(), req.getRemarks(), req.getChallanNo(), req.getSerialNo(), req.getDateOfReceipt()
        );
        return ResponseEntity.status(HttpStatus.CREATED).body(tx);
    }

    @PostMapping("/outward")
    public ResponseEntity<Transaction> outward(@Valid @RequestBody MovementRequest req) {
        String productId = productService.findByItemCode(req.getItemCode())
            .orElseThrow(() -> new IllegalArgumentException("Product not found for itemCode: " + req.getItemCode()))
            .getId();
        Transaction tx = transactionService.recordOutward(productId, req.getQuantity(), req.getRemarks(), req.getUnits(), req.getChallanNo(), req.getLocation(), req.getDateOfReceipt());
        return ResponseEntity.status(HttpStatus.CREATED).body(tx);
    }

    @PostMapping("/damaged")
    public ResponseEntity<Transaction> damaged(@Valid @RequestBody MovementRequest req) {
        String productId = productService.findByItemCode(req.getItemCode())
            .orElseThrow(() -> new IllegalArgumentException("Product not found for itemCode: " + req.getItemCode()))
            .getId();
        Transaction tx = transactionService.recordDamaged(productId, req.getQuantity(), req.getRemarks(), req.getUnits(), req.getChallanNo(), req.getLocation(), req.getDateOfReceipt());
        return ResponseEntity.status(HttpStatus.CREATED).body(tx);
    }
}


