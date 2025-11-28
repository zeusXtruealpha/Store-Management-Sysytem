package com.stores.Stores.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.stores.Stores.model.Product;
import com.stores.Stores.service.ProductService;

@RestController
@RequestMapping("/api/instore")
public class InstoreController {

    private final ProductService productService;

    public InstoreController(ProductService productService) {
        this.productService = productService;
    }

    @GetMapping
    public List<Product> currentStock() {
        return productService.findAll();
    }
}


