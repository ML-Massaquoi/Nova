import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { AddressService } from '../../services/address.service';
import { OrderService } from '../../services/order.service';
import { AuthService } from '../../services/auth.service';
import { Cart } from '../../models/cart.model';
import { DeliveryAddress, CreateOrderRequest } from '../../models/order.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './cart.component.html'
})
export class CartComponent implements OnInit {
  cart: Cart | null = null;
  addresses: DeliveryAddress[] = [];
  selectedAddressId: number | null = null;
  paymentMethod: string = 'CASH_ON_DELIVERY';
  specialInstructions: string = '';
  showAddressForm = false;
  loading = false;
  currentUser: any;

  newAddress: DeliveryAddress = {
    label: 'Home',
    addressLine1: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'USA',
    isDefault: false
  };

  constructor(
    public router: Router,
    private cartService: CartService,
    private addressService: AddressService,
    private orderService: OrderService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.authService.currentUser.subscribe(user => {
      this.currentUser = user;
      if (user) {
        this.loadAddresses();
      }
    });

    this.cartService.cart$.subscribe(cart => {
      this.cart = cart;
    });
  }

  loadAddresses(): void {
    this.addressService.getMyAddresses().subscribe({
      next: (addresses) => {
        this.addresses = addresses;
        const defaultAddress = addresses.find(addr => addr.isDefault);
        if (defaultAddress && defaultAddress.id) {
          this.selectedAddressId = defaultAddress.id;
        }
      },
      error: (err) => {
        console.error('Error loading addresses:', err);
      }
    });
  }

  updateQuantity(menuItemId: number, quantity: number): void {
    this.cartService.updateQuantity(menuItemId, quantity);
  }

  removeItem(menuItemId: number): void {
    this.cartService.removeItem(menuItemId);
  }

  saveAddress(): void {
    if (!this.newAddress.addressLine1 || !this.newAddress.city || 
        !this.newAddress.state || !this.newAddress.postalCode) {
      alert('Please fill in all address fields');
      return;
    }

    this.addressService.addAddress(this.newAddress).subscribe({
      next: (address) => {
        this.addresses.push(address);
        if (address.id) {
          this.selectedAddressId = address.id;
        }
        this.showAddressForm = false;
        this.resetAddressForm();
      },
      error: (err) => {
        console.error('Error saving address:', err);
        alert('Failed to save address. Please try again.');
      }
    });
  }

  resetAddressForm(): void {
    this.newAddress = {
      label: 'Home',
      addressLine1: '',
      city: '',
      state: '',
      postalCode: '',
      country: 'USA',
      isDefault: false
    };
  }

  placeOrder(): void {
    if (!this.currentUser) {
      this.router.navigate(['/login']);
      return;
    }

    if (!this.selectedAddressId || !this.cart || this.cart.items.length === 0) {
      return;
    }

    this.loading = true;

    const orderRequest: CreateOrderRequest = {
      restaurantId: this.cart.restaurantId,
      deliveryAddressId: this.selectedAddressId,
      items: this.cart.items.map(item => ({
        menuItemId: item.menuItem.id,
        quantity: item.quantity,
        specialInstructions: item.specialInstructions
      })),
      specialInstructions: this.specialInstructions,
      paymentMethod: this.paymentMethod
    };

    this.orderService.createOrder(orderRequest).subscribe({
      next: (order) => {
        this.cartService.clearCart();
        this.router.navigate(['/order-success', order.id]);
      },
      error: () => {
        this.loading = false;
        alert('Failed to place order. Please try again.');
      }
    });
  }
}
