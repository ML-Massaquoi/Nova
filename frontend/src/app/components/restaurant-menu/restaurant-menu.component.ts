import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { RestaurantService } from '../../services/restaurant.service';
import { MenuItemService } from '../../services/menu-item.service';
import { CartService } from '../../services/cart.service';
import { Restaurant } from '../../models/restaurant.model';
import { MenuItem } from '../../models/menu-item.model';

@Component({
  selector: 'app-restaurant-menu',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen bg-gray-50">
      <nav class="bg-white shadow-lg sticky top-0 z-50">
        <div class="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <button (click)="router.navigate(['/'])" class="text-red-600 hover:text-red-700 font-semibold">
            ← Back to Restaurants
          </button>
          <button *ngIf="cartItemCount > 0" (click)="router.navigate(['/cart'])"
            class="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition shadow-lg">
            🛒 View Cart ({{cartItemCount}})
          </button>
        </div>
      </nav>

      <div *ngIf="restaurant" class="bg-gradient-to-r from-red-600 to-orange-500 text-white py-12">
        <div class="max-w-7xl mx-auto px-4">
          <h1 class="text-4xl font-bold mb-2">{{restaurant.name}}</h1>
          <p class="text-lg mb-4">{{restaurant.description}}</p>
          <div class="flex items-center space-x-6">
            <span class="flex items-center space-x-1">
              <span>⭐</span>
              <span>{{restaurant.rating.toFixed(1)}} ({{restaurant.totalReviews}} reviews)</span>
            </span>
            <span>🚚 Delivery: ${'$'}{{restaurant.deliveryFee}}</span>
            <span>⏱️ {{restaurant.estimatedDeliveryTime}} min</span>
          </div>
        </div>
      </div>

      <div class="max-w-7xl mx-auto px-4 py-12">
        <h2 class="text-3xl font-bold text-gray-900 mb-8">Menu</h2>
        
        <div *ngIf="loading" class="text-center py-12">
          <div class="inline-block animate-spin rounded-full h-12 w-12 border-4 border-red-600 border-t-transparent"></div>
        </div>

        <div *ngIf="!loading" class="space-y-8">
          <div *ngFor="let category of categories">
            <h3 class="text-2xl font-bold text-gray-800 mb-4">{{category}}</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div *ngFor="let item of getMenuItemsByCategory(category)"
                class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transform hover:-translate-y-1 transition duration-300">
                <div class="h-48 bg-gradient-to-br from-orange-300 to-red-300 relative">
                  <img *ngIf="item.imageUrl" [src]="item.imageUrl" [alt]="item.name"
                    class="w-full h-full object-cover">
                  <div *ngIf="!item.imageUrl" class="w-full h-full flex items-center justify-center text-6xl">
                    🍔
                  </div>
                  <div *ngIf="!item.isAvailable" 
                    class="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <span class="text-white font-bold text-xl">Not Available</span>
                  </div>
                </div>
                <div class="p-5">
                  <div class="flex justify-between items-start mb-2">
                    <h4 class="text-lg font-bold text-gray-900">{{item.name}}</h4>
                    <span class="text-lg font-bold text-red-600">${'$'}{{item.price}}</span>
                  </div>
                  <p class="text-gray-600 text-sm mb-3">{{item.description}}</p>
                  <div class="flex items-center justify-between mb-3">
                    <div class="flex space-x-2">
                      <span *ngIf="item.isVegetarian" class="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full">
                        🌱 Vegetarian
                      </span>
                      <span *ngIf="item.isVegan" class="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full">
                        🌿 Vegan
                      </span>
                    </div>
                  </div>
                  <button (click)="addToCart(item)" [disabled]="!item.isAvailable"
                    class="w-full py-2 px-4 bg-red-600 text-white rounded-lg hover:bg-red-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed font-semibold">
                    {{item.isAvailable ? '+ Add to Cart' : 'Not Available'}}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div *ngIf="!loading && menuItems.length === 0" class="text-center py-12">
          <div class="text-6xl mb-4">📋</div>
          <p class="text-xl text-gray-600">No menu items available</p>
        </div>
      </div>

      <div *ngIf="showNotification" 
        class="fixed bottom-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg animate-bounce">
        ✓ Added to cart!
      </div>
    </div>
  `
})
export class RestaurantMenuComponent implements OnInit {
  restaurantId!: number;
  restaurant: Restaurant | null = null;
  menuItems: MenuItem[] = [];
  categories: string[] = [];
  loading = true;
  cartItemCount = 0;
  showNotification = false;

  constructor(
    public router: Router,
    private route: ActivatedRoute,
    private restaurantService: RestaurantService,
    private menuItemService: MenuItemService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.restaurantId = +params['id'];
      this.loadRestaurant();
      this.loadMenu();
    });

    this.cartService.cart$.subscribe(cart => {
      this.cartItemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);
    });
  }

  loadRestaurant(): void {
    this.restaurantService.getRestaurantById(this.restaurantId).subscribe({
      next: (data) => {
        this.restaurant = data;
      },
      error: (err) => {
        console.error('Error loading restaurant:', err);
        alert('Failed to load restaurant details');
        this.router.navigate(['/']);
      }
    });
  }

  loadMenu(): void {
    this.menuItemService.getMenuItemsByRestaurant(this.restaurantId).subscribe({
      next: (data) => {
        this.menuItems = data;
        this.categories = [...new Set(data.map(item => item.category))];
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading menu:', err);
        this.loading = false;
      }
    });
  }

  getMenuItemsByCategory(category: string): MenuItem[] {
    return this.menuItems.filter(item => item.category === category);
  }

  addToCart(item: MenuItem): void {
    if (this.restaurant) {
      this.cartService.addItem(
        { ...item, restaurant: { id: this.restaurantId, name: this.restaurant.name } },
        this.restaurant.name,
        this.restaurant.deliveryFee
      );
      
      this.showNotification = true;
      setTimeout(() => {
        this.showNotification = false;
      }, 2000);
    }
  }
}
