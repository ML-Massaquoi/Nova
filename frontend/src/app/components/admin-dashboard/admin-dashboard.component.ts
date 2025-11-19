import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { OrderService } from '../../services/order.service';
import { AuthService } from '../../services/auth.service';
import { RestaurantService } from '../../services/restaurant.service';
import { MenuItemService } from '../../services/menu-item.service';
import { Order } from '../../models/order.model';
import { Restaurant } from '../../models/restaurant.model';
import { MenuItem } from '../../models/menu-item.model';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-dashboard.component.html'
})
export class AdminDashboardComponent implements OnInit {
  orders: Order[] = [];
  pendingOrders: Order[] = [];
  restaurants: Restaurant[] = [];
  menuItems: MenuItem[] = [];
  loading = true;
  activeTab = 'pending';

  // Restaurant form
  showRestaurantForm = false;
  restaurantForm: Restaurant = this.getEmptyRestaurant();
  editingRestaurantId: number | null = null;

  // Menu item form
  showMenuItemForm = false;
  menuItemForm: MenuItem = this.getEmptyMenuItem();
  editingMenuItemId: number | null = null;
  selectedRestaurantId: number | null = null;

  constructor(
    private orderService: OrderService,
    private authService: AuthService,
    private restaurantService: RestaurantService,
    private menuItemService: MenuItemService,
    public router: Router
  ) {}

  ngOnInit(): void {
    if (!this.authService.isAdmin()) {
      this.router.navigate(['/']);
      return;
    }
    this.loadOrders();
    this.loadRestaurants();
  }

  loadOrders(): void {
    this.orderService.getAllOrders().subscribe({
      next: (orders) => {
        this.orders = orders;
        this.pendingOrders = orders.filter(o => o.status === 'PENDING');
        this.loading = false;
      }
    });
  }

  updateOrderStatus(orderId: number, status: string): void {
    this.orderService.updateOrderStatus(orderId, status).subscribe({
      next: () => {
        this.loadOrders();
      }
    });
  }

  getStatusColor(status: string): string {
    const colors: any = {
      'PENDING': 'bg-yellow-100 text-yellow-800',
      'VALIDATED': 'bg-blue-100 text-blue-800',
      'CONFIRMED': 'bg-purple-100 text-purple-800',
      'PREPARING': 'bg-orange-100 text-orange-800',
      'OUT_FOR_DELIVERY': 'bg-indigo-100 text-indigo-800',
      'DELIVERED': 'bg-green-100 text-green-800',
      'CANCELLED': 'bg-red-100 text-red-800',
      'REJECTED': 'bg-gray-100 text-gray-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  // Restaurant management
  loadRestaurants(): void {
    this.restaurantService.getAllRestaurants().subscribe({
      next: (restaurants) => {
        this.restaurants = restaurants;
      }
    });
  }

  getEmptyRestaurant(): Restaurant {
    return {
      id: 0,
      name: '',
      description: '',
      address: '',
      city: '',
      phoneNumber: '',
      imageUrl: '',
      rating: 0,
      totalReviews: 0,
      isActive: true,
      cuisineType: '',
      deliveryFee: 0,
      estimatedDeliveryTime: 30,
      createdAt: '',
      updatedAt: ''
    };
  }

  openRestaurantForm(restaurant?: Restaurant): void {
    if (restaurant && restaurant.id) {
      this.editingRestaurantId = restaurant.id;
      this.restaurantForm = { ...restaurant };
    } else {
      this.editingRestaurantId = null;
      this.restaurantForm = this.getEmptyRestaurant();
    }
    this.showRestaurantForm = true;
  }

  saveRestaurant(): void {
    if (!this.restaurantForm.name || !this.restaurantForm.phoneNumber || 
        !this.restaurantForm.address || !this.restaurantForm.city) {
      alert('Please fill in all required fields (Name, Phone, Address, City)');
      return;
    }

    if (this.editingRestaurantId) {
      this.restaurantService.updateRestaurant(this.editingRestaurantId, this.restaurantForm).subscribe({
        next: () => {
          this.loadRestaurants();
          this.cancelRestaurantForm();
        },
        error: (err) => {
          console.error('Error updating restaurant:', err);
          alert('Failed to update restaurant. Check console for details.');
        }
      });
    } else {
      this.restaurantService.createRestaurant(this.restaurantForm).subscribe({
        next: () => {
          this.loadRestaurants();
          this.cancelRestaurantForm();
        },
        error: (err) => {
          console.error('Error creating restaurant:', err);
          alert('Failed to create restaurant. Check console for details.');
        }
      });
    }
  }

  deleteRestaurant(id: number): void {
    if (confirm('Are you sure you want to delete this restaurant?')) {
      this.restaurantService.deleteRestaurant(id).subscribe({
        next: () => {
          this.loadRestaurants();
        }
      });
    }
  }

  cancelRestaurantForm(): void {
    this.showRestaurantForm = false;
    this.restaurantForm = this.getEmptyRestaurant();
    this.editingRestaurantId = null;
  }

  // Menu item management
  loadMenuItems(restaurantId: number): void {
    this.selectedRestaurantId = restaurantId;
    this.menuItemService.getMenuItemsByRestaurant(restaurantId).subscribe({
      next: (items) => {
        this.menuItems = items;
      }
    });
  }

  getEmptyMenuItem(): MenuItem {
    return {
      id: 0,
      name: '',
      description: '',
      price: 0,
      category: '',
      imageUrl: '',
      isAvailable: true,
      isVegetarian: false,
      isVegan: false,
      preparationTime: 15
    };
  }

  openMenuItemForm(menuItem?: MenuItem): void {
    if (menuItem && menuItem.id) {
      this.editingMenuItemId = menuItem.id;
      this.menuItemForm = { ...menuItem };
    } else {
      this.editingMenuItemId = null;
      this.menuItemForm = this.getEmptyMenuItem();
    }
    this.showMenuItemForm = true;
  }

  saveMenuItem(): void {
    if (!this.selectedRestaurantId) {
      alert('Please select a restaurant first');
      return;
    }

    // Create the payload with proper restaurant relationship
    const menuItemPayload: any = {
      name: this.menuItemForm.name,
      description: this.menuItemForm.description,
      price: this.menuItemForm.price,
      imageUrl: this.menuItemForm.imageUrl,
      isAvailable: this.menuItemForm.isAvailable,
      isVegetarian: this.menuItemForm.isVegetarian,
      isVegan: this.menuItemForm.isVegan,
      category: this.menuItemForm.category,
      preparationTime: this.menuItemForm.preparationTime,
      restaurant: {
        id: this.selectedRestaurantId
      }
    };

    if (this.editingMenuItemId) {
      this.menuItemService.updateMenuItem(this.editingMenuItemId, menuItemPayload).subscribe({
        next: () => {
          if (this.selectedRestaurantId) {
            this.loadMenuItems(this.selectedRestaurantId);
          }
          this.cancelMenuItemForm();
        },
        error: (err) => {
          console.error('Error updating menu item:', err);
          alert('Failed to update menu item. Check console for details.');
        }
      });
    } else {
      this.menuItemService.createMenuItem(menuItemPayload).subscribe({
        next: () => {
          if (this.selectedRestaurantId) {
            this.loadMenuItems(this.selectedRestaurantId);
          }
          this.cancelMenuItemForm();
        },
        error: (err) => {
          console.error('Error creating menu item:', err);
          alert('Failed to create menu item. Check console for details.');
        }
      });
    }
  }

  deleteMenuItem(id: number): void {
    if (confirm('Are you sure you want to delete this menu item?')) {
      this.menuItemService.deleteMenuItem(id).subscribe({
        next: () => {
          if (this.selectedRestaurantId) {
            this.loadMenuItems(this.selectedRestaurantId);
          }
        }
      });
    }
  }

  cancelMenuItemForm(): void {
    this.showMenuItemForm = false;
    this.menuItemForm = this.getEmptyMenuItem();
    this.editingMenuItemId = null;
  }
}
