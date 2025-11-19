import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject } from 'rxjs';
import { Cart, CartItem } from '../models/cart.model';
import { MenuItem } from '../models/menu-item.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);
  
  private cartSubject = new BehaviorSubject<Cart>(this.getInitialCart());
  public cart$ = this.cartSubject.asObservable();

  constructor() { }

  private getInitialCart(): Cart {
    if (!this.isBrowser) {
      return this.createEmptyCart();
    }
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : this.createEmptyCart();
  }

  private createEmptyCart(): Cart {
    return {
      items: [],
      restaurantId: 0,
      restaurantName: '',
      subtotal: 0,
      deliveryFee: 0,
      tax: 0,
      total: 0
    };
  }

  private saveCart(cart: Cart): void {
    if (this.isBrowser) {
      localStorage.setItem('cart', JSON.stringify(cart));
    }
    this.cartSubject.next(cart);
  }

  private calculateTotals(cart: Cart): void {
    cart.subtotal = cart.items.reduce((sum, item) => sum + (item.menuItem.price * item.quantity), 0);
    cart.tax = cart.subtotal * 0.1; // 10% tax
    cart.total = cart.subtotal + cart.deliveryFee + cart.tax;
  }

  addItem(menuItem: MenuItem, restaurantName: string, deliveryFee: number): void {
    const cart = this.cartSubject.value;

    // If cart is empty or from different restaurant, clear it
    if (cart.items.length === 0 || cart.restaurantId !== menuItem.restaurant!.id) {
      cart.items = [];
      cart.restaurantId = menuItem.restaurant!.id;
      cart.restaurantName = restaurantName;
      cart.deliveryFee = deliveryFee;
    }

    // Check if item already exists
    const existingItem = cart.items.find(item => item.menuItem.id === menuItem.id);
    if (existingItem) {
      existingItem.quantity++;
    } else {
      cart.items.push({
        menuItem: {
          id: menuItem.id,
          name: menuItem.name,
          price: menuItem.price,
          imageUrl: menuItem.imageUrl,
          restaurantId: menuItem.restaurant!.id,
          restaurantName: restaurantName
        },
        quantity: 1
      });
    }

    this.calculateTotals(cart);
    this.saveCart(cart);
  }

  removeItem(menuItemId: number): void {
    const cart = this.cartSubject.value;
    cart.items = cart.items.filter(item => item.menuItem.id !== menuItemId);
    
    if (cart.items.length === 0) {
      this.clearCart();
    } else {
      this.calculateTotals(cart);
      this.saveCart(cart);
    }
  }

  updateQuantity(menuItemId: number, quantity: number): void {
    const cart = this.cartSubject.value;
    const item = cart.items.find(item => item.menuItem.id === menuItemId);
    
    if (item) {
      if (quantity <= 0) {
        this.removeItem(menuItemId);
      } else {
        item.quantity = quantity;
        this.calculateTotals(cart);
        this.saveCart(cart);
      }
    }
  }

  clearCart(): void {
    this.saveCart(this.createEmptyCart());
  }

  getCart(): Cart {
    return this.cartSubject.value;
  }

  getItemCount(): number {
    return this.cartSubject.value.items.reduce((sum, item) => sum + item.quantity, 0);
  }
}
