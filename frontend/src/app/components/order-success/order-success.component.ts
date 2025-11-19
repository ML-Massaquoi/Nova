import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-order-success',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center px-4">
      <div class="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 text-center">
        <div class="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
          <svg class="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>
        
        <h1 class="text-3xl font-bold text-gray-900 mb-2">Order Placed Successfully!</h1>
        <p class="text-gray-600 mb-2">Order #{{orderId}}</p>
        <p class="text-gray-600 mb-6">Your order has been sent to admin for validation</p>
        
        <div class="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6 text-left">
          <p class="text-sm text-blue-700">
            <strong>What's next?</strong><br>
            1. Admin will validate your order<br>
            2. Restaurant will prepare your food<br>
            3. Delivery will be on its way!
          </p>
        </div>

        <div class="space-y-3">
          <button (click)="router.navigate(['/my-orders'])" 
            class="w-full py-3 px-4 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-semibold">
            View My Orders
          </button>
          <button (click)="router.navigate(['/'])" 
            class="w-full py-3 px-4 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition">
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  `
})
export class OrderSuccessComponent implements OnInit {
  orderId: string = '';

  constructor(
    public router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.orderId = params['id'];
    });
  }
}
