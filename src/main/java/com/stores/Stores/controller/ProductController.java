package com.stores.Stores.controller;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.http.HttpStatus;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.stores.Stores.dto.ProductSummary;
import com.stores.Stores.model.Product;
import com.stores.Stores.model.Transaction;
import com.stores.Stores.service.ProductService;
import com.stores.Stores.repository.TransactionRepository;

@RestController
@RequestMapping("/api/products")
@Validated
public class ProductController {

    private final ProductService productService;
    private final TransactionRepository transactionRepository;

    public ProductController(ProductService productService, TransactionRepository transactionRepository) {
        this.productService = productService;
        this.transactionRepository = transactionRepository;
    }

    @GetMapping
    public List<ProductSummary> list() {
        return productService.findAll().stream().map(p -> {
            ProductSummary s = new ProductSummary();
            s.setId(p.getId());
            s.setItemCode(p.getItemCode());
            s.setDescription(p.getDescription());
            s.setMake(p.getMake());
            s.setUnits(p.getUnits());
            s.setLocation(p.getLocation());
            s.setQuantity(p.getQuantity());
            Transaction last = transactionRepository.findTopByProductIdOrderByDateOfReceiptDesc(p.getId());
            s.setLastDateOfReceipt(last != null ? last.getDateOfReceipt() : null);
            return s;
        }).collect(Collectors.toList());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Product> get(@PathVariable String id) {
        return productService.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    // Product creation is via Inward only.

    @PutMapping("/{id}")
    public ResponseEntity<Product> update(@PathVariable String id, @Valid @RequestBody Product product) {
        Product updated = productService.update(id, product);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable String id) {
        productService.delete(id);
        return ResponseEntity.noContent().build();
    }
}


