import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { LoginRequest } from '../../models/auth.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-orange-50 py-12 px-4 sm:px-6 lg:px-8">
      <div class="max-w-md w-full space-y-8">
        <div>
          <h2 class="mt-6 text-center text-4xl font-extrabold text-gray-900">
            🍕 FoodExpress
          </h2>
          <p class="mt-2 text-center text-sm text-gray-600">
            Sign in to your account
          </p>
        </div>
        <form class="mt-8 space-y-6 bg-white p-8 rounded-2xl shadow-xl" (ngSubmit)="onSubmit()">
          <div *ngIf="error" class="bg-red-50 border-l-4 border-red-500 p-4 rounded">
            <p class="text-sm text-red-700">{{ error }}</p>
          </div>
          
          <div class="rounded-md shadow-sm space-y-4">
            <div>
              <label for="email" class="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input id="email" name="email" type="email" required [(ngModel)]="credentials.email"
                class="appearance-none relative block w-full px-4 py-3 border border-gray-300 rounded-lg
                placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-500 
                focus:border-transparent transition duration-150" placeholder="your@email.com">
            </div>
            <div>
              <label for="password" class="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input id="password" name="password" type="password" required [(ngModel)]="credentials.password"
                class="appearance-none relative block w-full px-4 py-3 border border-gray-300 rounded-lg
                placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-500 
                focus:border-transparent transition duration-150" placeholder="••••••••">
            </div>
          </div>

          <div>
            <button type="submit" [disabled]="loading"
              class="group relative w-full flex justify-center py-3 px-4 border border-transparent 
              text-sm font-medium rounded-lg text-white bg-gradient-to-r from-red-600 to-red-500 
              hover:from-red-700 hover:to-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 
              focus:ring-red-500 transition duration-150 disabled:opacity-50 shadow-lg">
              <span *ngIf="loading" class="mr-2">⏳</span>
              {{ loading ? 'Signing in...' : 'Sign in' }}
            </button>
          </div>

          <div class="text-center">
            <p class="text-sm text-gray-600">
              Don't have an account? 
              <a routerLink="/register" class="font-medium text-red-600 hover:text-red-500 transition">
                Sign up here
              </a>
            </p>
          </div>
        </form>
      </div>
    </div>
  `
})
export class LoginComponent {
  credentials: LoginRequest = { email: '', password: '' };
  loading = false;
  error = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    this.loading = true;
    this.error = '';

    this.authService.login(this.credentials).subscribe({
      next: (response) => {
        if (response.role === 'ADMIN') {
          this.router.navigate(['/admin']);
        } else {
          this.router.navigate(['/']);
        }
      },
      error: (err) => {
        this.error = 'Invalid email or password';
        this.loading = false;
      }
    });
  }
}
