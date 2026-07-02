package com.example.ecommerce_shop.controller;


import com.example.ecommerce_shop.entity.Category;
import com.example.ecommerce_shop.entity.Product;
import com.example.ecommerce_shop.repository.CategoryRepository;
import com.example.ecommerce_shop.repository.ProductRepository;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class ProductController {
    private final  ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

    @GetMapping
    public List<Product> getAllproducts(){
        return productRepository.findAll();
    }

    @PostMapping("/{categoryId}")
    public Product createProduct(@PathVariable Long categoryId, @RequestBody Product product) {
        Category category = categoryRepository.findById(categoryId).orElseThrow(() -> new RuntimeException("Category not found"));

        product.setCategory(category);

        return productRepository.save(product);
    }



    @DeleteMapping("/{id}")
    public void deleteProduct(@PathVariable Long id){
        productRepository.deleteById(id);
    }
}
