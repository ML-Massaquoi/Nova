import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { OrderService } from '../../services/order.service';
import { Order } from '../../models/order.model';

@Component({
  selector: 'app-my-orders',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen bg-gray-50 py-8">
      <div class="max-w-6xl mx-auto px-4">
        <div class="flex justify-between items-center mb-8">
          <h1 class="text-3xl font-bold text-gray-900">My Orders</h1>
          <button (click)="router.navigate(['/'])" 
            class="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
            ← Back to Home
          </button>
        </div>

        <div *ngIf="loading" class="text-center py-12">
          <div class="inline-block animate-spin rounded-full h-12 w-12 border-4 border-red-600 border-t-transparent"></div>
        </div>

        <div *ngIf="!loading && orders.length === 0" class="text-center py-12">
          <div class="text-6xl mb-4">📦</div>
          <p class="text-xl text-gray-600 mb-4">No orders yet</p>
          <button (click)="router.navigate(['/'])" 
            class="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700">
            Start Ordering
          </button>
        </div>

        <div *ngIf="!loading" class="space-y-6">
          <div *ngFor="let order of orders" 
            class="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition">
            <div class="flex justify-between items-start mb-4">
              <div>
                <h3 class="text-xl font-bold text-gray-900">Order #{{order.id}}</h3>
                <p class="text-gray-600">{{order.restaurantName}}</p>
                <p class="text-sm text-gray-500">{{order.createdAt | date:'medium'}}</p>
              </div>
              <div class="text-right">
                <span [class]="'px-4 py-2 rounded-full font-semibold text-sm ' + getStatusColor(order.status)">
                  {{order.status}}
                </span>
                <p class="text-xl font-bold text-red-600 mt-2">${'$'}{{order.totalAmount}}</p>
              </div>
            </div>

            <div class="border-t border-gray-200 pt-4 mb-4">
              <div *ngFor="let item of order.items" class="flex justify-between py-2">
                <span>{{item.quantity}}x {{item.menuItemName}}</span>
                <span class="font-semibold">${'$'}{{(item.price * item.quantity).toFixed(2)}}</span>
              </div>
            </div>

            <div class="border-t border-gray-200 pt-4">
              <p class="text-sm text-gray-600">
                <strong>Delivery Address:</strong> 
                {{order.deliveryAddress.addressLine1}}, {{order.deliveryAddress.city}}
              </p>
              <p *ngIf="order.estimatedDeliveryTime" class="text-sm text-gray-600 mt-1">
                <strong>Estimated Delivery:</strong> 
                {{order.estimatedDeliveryTime | date:'short'}}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class MyOrdersComponent implements OnInit {
  orders: Order[] = [];
  loading = true;

  constructor(
    public router: Router,
    private orderService: OrderService
  ) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.orderService.getMyOrders().subscribe({
      next: (orders) => {
        this.orders = orders;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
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
      'CANCELLED': 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  }
}
