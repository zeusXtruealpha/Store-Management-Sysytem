package com.stores.Stores.repository;

import java.util.List;
import java.time.Instant;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.stores.Stores.model.Transaction;
import com.stores.Stores.model.TransactionType;

public interface TransactionRepository extends MongoRepository<Transaction, String> {
    List<Transaction> findByProductId(String productId);
    List<Transaction> findByType(TransactionType type);
    List<Transaction> findByTypeAndDateOfReceiptBetween(TransactionType type, Instant from, Instant to);
    Transaction findTopByProductIdOrderByDateOfReceiptDesc(String productId);
}


