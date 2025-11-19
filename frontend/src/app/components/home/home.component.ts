import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { RestaurantService } from '../../services/restaurant.service';
import { AuthService } from '../../services/auth.service';
import { CartService } from '../../services/cart.service';
import { Restaurant } from '../../models/restaurant.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Navigation -->
      <nav class="bg-white shadow-lg sticky top-0 z-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between h-16">
            <div class="flex items-center">
              <h1 class="text-2xl font-bold text-red-600">🍕 FoodExpress</h1>
            </div>
            <div class="flex items-center space-x-4">
              <div *ngIf="cartItemCount > 0" class="relative">
                <button (click)="router.navigate(['/cart'])" 
                  class="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition">
                  <span>🛒</span>
                  <span>Cart ({{ cartItemCount }})</span>
                </button>
              </div>
              <div *ngIf="currentUser" class="flex items-center space-x-4">
                <span class="text-gray-700">Hi, {{ currentUser.firstName }}!</span>
                <button (click)="router.navigate(['/my-orders'])" 
                  class="px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition">
                  My Orders
                </button>
                <button *ngIf="currentUser.role === 'ADMIN'" (click)="router.navigate(['/admin'])"
                  class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition">
                  Admin Dashboard
                </button>
                <button (click)="logout()" class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition">
                  Logout
                </button>
              </div>
              <div *ngIf="!currentUser" class="flex items-center space-x-2">
                <button (click)="router.navigate(['/login'])" class="px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200">
                  Login
                </button>
                <button (click)="router.navigate(['/register'])" class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
                  Sign Up
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <!-- Hero Section -->
      <div class="bg-gradient-to-r from-red-600 to-orange-500 text-white py-20">
        <div class="max-w-7xl mx-auto px-4 text-center">
          <h2 class="text-5xl font-extrabold mb-4">Delicious Food, Delivered Fast! 🚀</h2>
          <p class="text-xl">Order from your favorite restaurants and get it delivered to your doorstep</p>
        </div>
      </div>

      <!-- Restaurants List -->
      <div class="max-w-7xl mx-auto px-4 py-12">
        <h3 class="text-3xl font-bold text-gray-900 mb-8">Available Restaurants</h3>
        
        <div *ngIf="loading" class="text-center py-12">
          <div class="inline-block animate-spin rounded-full h-12 w-12 border-4 border-red-600 border-t-transparent"></div>
          <p class="mt-4 text-gray-600">Loading restaurants...</p>
        </div>

        <div *ngIf="!loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div *ngFor="let restaurant of restaurants" 
            (click)="viewRestaurant(restaurant.id)"
            class="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transform hover:-translate-y-1 transition duration-300 cursor-pointer">
            <div class="h-48 bg-gradient-to-br from-red-400 to-orange-400 relative overflow-hidden">
              <img *ngIf="restaurant.imageUrl" [src]="restaurant.imageUrl" [alt]="restaurant.name"
                class="w-full h-full object-cover">
              <div *ngIf="!restaurant.imageUrl" class="w-full h-full flex items-center justify-center text-6xl">
                🍽️
              </div>
            </div>
            <div class="p-6">
              <h4 class="text-xl font-bold text-gray-900 mb-2">{{ restaurant.name }}</h4>
              <p class="text-gray-600 text-sm mb-3 line-clamp-2">{{ restaurant.description }}</p>
              <div class="flex items-center justify-between mb-3">
                <div class="flex items-center space-x-1">
                  <span class="text-yellow-500">⭐</span>
                  <span class="font-semibold">{{ restaurant.rating.toFixed(1) }}</span>
                  <span class="text-gray-500 text-sm">({{ restaurant.totalReviews }})</span>
                </div>
                <span class="text-sm px-3 py-1 bg-red-100 text-red-600 rounded-full font-medium">
                  {{ restaurant.cuisineType }}
                </span>
              </div>
              <div class="flex items-center justify-between text-sm text-gray-600">
                <span>🚚 \${{restaurant.deliveryFee}}</span>
                <span>⏱️ {{restaurant.estimatedDeliveryTime}} min</span>
              </div>
            </div>
          </div>
        </div>

        <div *ngIf="!loading && restaurants.length === 0" class="text-center py-12">
          <div class="text-6xl mb-4">🍴</div>
          <p class="text-xl text-gray-600">No restaurants available at the moment</p>
        </div>
      </div>
    </div>
  `
})
export class HomeComponent implements OnInit {
  restaurants: Restaurant[] = [];
  loading = true;
  currentUser: any;
  cartItemCount = 0;

  constructor(
    public router: Router,
    private restaurantService: RestaurantService,
    private authService: AuthService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.authService.currentUser.subscribe(user => {
      this.currentUser = user;
    });

    this.cartService.cart$.subscribe(cart => {
      this.cartItemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);
    });

    this.loadRestaurants();
  }

  loadRestaurants(): void {
    this.restaurantService.getAllRestaurants().subscribe({
      next: (data) => {
        this.restaurants = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading restaurants:', err);
        this.loading = false;
      }
    });
  }

  viewRestaurant(id: number): void {
    this.router.navigate(['/restaurant', id]);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
