package com.stores.Stores.repository;

import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.stores.Stores.model.Product;

public interface ProductRepository extends MongoRepository<Product, String> {
    Optional<Product> findByItemCode(String itemCode);
}


