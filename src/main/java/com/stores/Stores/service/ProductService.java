package com.stores.Stores.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.stores.Stores.model.Product;
import com.stores.Stores.repository.ProductRepository;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public List<Product> findAll() {
        return productRepository.findAll();
    }

    public Optional<Product> findById(String id) {
        return productRepository.findById(id);
    }

    public Optional<Product> findByItemCode(String itemCode) {
        return productRepository.findByItemCode(itemCode);
    }

    public Product create(Product product) {
        return productRepository.save(product);
    }

    public Product update(String id, Product updated) {
        return productRepository.findById(id)
            .map(existing -> {
                existing.setItemCode(updated.getItemCode());
                existing.setDescription(updated.getDescription());
                existing.setMake(updated.getMake());
                existing.setUnits(updated.getUnits());
                existing.setLocation(updated.getLocation());
                existing.setQuantity(updated.getQuantity());
                return productRepository.save(existing);
            })
            .orElseThrow(() -> new IllegalArgumentException("Product not found: " + id));
    }

    public void delete(String id) {
        productRepository.deleteById(id);
    }

    @Transactional
    public Product adjustQuantity(String productId, int delta) {
        Product product = productRepository.findById(productId)
            .orElseThrow(() -> new IllegalArgumentException("Product not found: " + productId));
        int newQty = product.getQuantity() + delta;
        if (newQty < 0) {
            throw new IllegalArgumentException("Insufficient stock. Current: " + product.getQuantity());
        }
        product.setQuantity(newQty);
        return productRepository.save(product);
    }
}


