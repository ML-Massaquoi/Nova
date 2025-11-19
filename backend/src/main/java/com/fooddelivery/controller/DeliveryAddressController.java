package com.fooddelivery.controller;

import com.fooddelivery.entity.DeliveryAddress;
import com.fooddelivery.service.DeliveryAddressService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/addresses")
@CrossOrigin(origins = "http://localhost:4200")
public class DeliveryAddressController {
    
    @Autowired
    private DeliveryAddressService deliveryAddressService;
    
    @GetMapping
    public ResponseEntity<List<DeliveryAddress>> getMyAddresses(Authentication authentication) {
        String userEmail = authentication.getName();
        return ResponseEntity.ok(deliveryAddressService.getUserAddresses(userEmail));
    }
    
    @PostMapping
    public ResponseEntity<DeliveryAddress> addAddress(@RequestBody DeliveryAddress address,
                                                       Authentication authentication) {
        String userEmail = authentication.getName();
        return ResponseEntity.ok(deliveryAddressService.addAddress(address, userEmail));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<DeliveryAddress> updateAddress(@PathVariable Long id,
                                                          @RequestBody DeliveryAddress address) {
        return ResponseEntity.ok(deliveryAddressService.updateAddress(id, address));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAddress(@PathVariable Long id) {
        deliveryAddressService.deleteAddress(id);
        return ResponseEntity.ok().build();
    }
}
