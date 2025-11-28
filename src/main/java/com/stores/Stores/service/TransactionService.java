package com.stores.Stores.service;

import java.util.List;
import java.time.Instant;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.stores.Stores.model.Transaction;
import com.stores.Stores.model.TransactionType;
import com.stores.Stores.repository.TransactionRepository;

@Service
public class TransactionService {

    private final TransactionRepository transactionRepository;
    private final ProductService productService;

    public TransactionService(TransactionRepository transactionRepository, ProductService productService) {
        this.transactionRepository = transactionRepository;
        this.productService = productService;
    }

    public List<Transaction> findAll() {
        return transactionRepository.findAll();
    }

    public List<Transaction> findByProduct(String productId) {
        return transactionRepository.findByProductId(productId);
    }

    public List<Transaction> findByType(TransactionType type) {
        return transactionRepository.findByType(type);
    }

    public List<Transaction> findByTypeAndDateRange(TransactionType type, Instant from, Instant to) {
        return transactionRepository.findByTypeAndDateOfReceiptBetween(type, from, to);
    }

    @Transactional
    public Transaction recordInward(String productId, int quantity, String remarks, String units, String challanNo, String location, String serialNo, Instant dateOfReceipt) {
        productService.adjustQuantity(productId, quantity);
        Transaction tx = new Transaction();
        tx.setProductId(productId);
        tx.setType(TransactionType.INWARD);
        tx.setQuantity(quantity);
        tx.setRemarks(remarks);
        tx.setUnits(units);
        tx.setChallanNo(challanNo);
        tx.setLocation(location);
        tx.setSerialNo(serialNo);
        tx.setDateOfReceipt(dateOfReceipt);
        return transactionRepository.save(tx);
    }

    @Transactional
    public Transaction recordOutward(String productId, int quantity, String remarks, String units, String challanNo, String location, Instant dateOfReceipt) {
        productService.adjustQuantity(productId, -quantity);
        Transaction tx = new Transaction();
        tx.setProductId(productId);
        tx.setType(TransactionType.OUTWARD);
        tx.setQuantity(quantity);
        tx.setRemarks(remarks);
        tx.setUnits(units);
        tx.setChallanNo(challanNo);
        tx.setLocation(location);
        tx.setDateOfReceipt(dateOfReceipt != null ? dateOfReceipt : Instant.now());
        return transactionRepository.save(tx);
    }

    @Transactional
    public Transaction recordDamaged(String productId, int quantity, String remarks, String units, String challanNo, String location, Instant dateOfReceipt) {
        productService.adjustQuantity(productId, -quantity);
        Transaction tx = new Transaction();
        tx.setProductId(productId);
        tx.setType(TransactionType.DAMAGED);
        tx.setQuantity(quantity);
        tx.setRemarks(remarks);
        tx.setUnits(units);
        tx.setChallanNo(challanNo);
        tx.setLocation(location);
        tx.setDateOfReceipt(dateOfReceipt != null ? dateOfReceipt : Instant.now());
        return transactionRepository.save(tx);
    }

    @Transactional
    public Transaction recordInwardByItemDetails(String itemCode, String description, String make, String units, String location,
                                                 int quantity, String remarks, String challanNo, String serialNo, Instant dateOfReceipt) {
        String productId = productService.findByItemCode(itemCode)
            .map(p -> {
                if (p.getDescription() == null || p.getDescription().isBlank()) p.setDescription(description);
                if (p.getMake() == null || p.getMake().isBlank()) p.setMake(make);
                if (p.getUnits() == null || p.getUnits().isBlank()) p.setUnits(units);
                if (p.getLocation() == null || p.getLocation().isBlank()) p.setLocation(location);
                return productService.create(p);
            })
            .orElseGet(() -> {
                com.stores.Stores.model.Product np = new com.stores.Stores.model.Product();
                np.setItemCode(itemCode);
                np.setDescription(description);
                np.setMake(make);
                np.setUnits(units);
                np.setLocation(location);
                np.setQuantity(0);
                return productService.create(np);
            })
            .getId();

        return recordInward(productId, quantity, remarks, units, challanNo, location, serialNo, dateOfReceipt);
    }
}


