package com.fooddelivery.service;

import com.fooddelivery.entity.DeliveryAddress;
import com.fooddelivery.entity.User;
import com.fooddelivery.repository.DeliveryAddressRepository;
import com.fooddelivery.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class DeliveryAddressService {
    
    @Autowired
    private DeliveryAddressRepository deliveryAddressRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    public List<DeliveryAddress> getUserAddresses(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return deliveryAddressRepository.findByUserId(user.getId());
    }
    
    @Transactional
    public DeliveryAddress addAddress(DeliveryAddress address, String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        address.setUser(user);
        
        if (address.getIsDefault()) {
            // Set all other addresses to non-default
            List<DeliveryAddress> userAddresses = deliveryAddressRepository.findByUserId(user.getId());
            userAddresses.forEach(a -> a.setIsDefault(false));
            deliveryAddressRepository.saveAll(userAddresses);
        }
        
        return deliveryAddressRepository.save(address);
    }
    
    @Transactional
    public DeliveryAddress updateAddress(Long id, DeliveryAddress address) {
        DeliveryAddress existingAddress = deliveryAddressRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Address not found"));
        
        existingAddress.setLabel(address.getLabel());
        existingAddress.setAddressLine1(address.getAddressLine1());
        existingAddress.setAddressLine2(address.getAddressLine2());
        existingAddress.setCity(address.getCity());
        existingAddress.setState(address.getState());
        existingAddress.setPostalCode(address.getPostalCode());
        existingAddress.setCountry(address.getCountry());
        existingAddress.setLandmark(address.getLandmark());
        
        if (address.getIsDefault()) {
            List<DeliveryAddress> userAddresses = deliveryAddressRepository.findByUserId(existingAddress.getUser().getId());
            userAddresses.forEach(a -> a.setIsDefault(false));
            deliveryAddressRepository.saveAll(userAddresses);
        }
        existingAddress.setIsDefault(address.getIsDefault());
        
        return deliveryAddressRepository.save(existingAddress);
    }
    
    @Transactional
    public void deleteAddress(Long id) {
        deliveryAddressRepository.deleteById(id);
    }
}
