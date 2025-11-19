# Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### Step 1: Database Setup
```bash
# Login to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE fooddeliverydb;
\q
```

### Step 2: Start Backend
```bash
# Navigate to backend
cd backend

# Build and run (Windows PowerShell)
.\gradlew.bat bootRun

# Or for Unix/Linux/Mac
./gradlew bootRun
```

Backend will start at: **http://localhost:8080**

### Step 3: Start Frontend
```bash
# Open new terminal
cd frontend

# Install dependencies (first time only)
npm install

# Start dev server
npm start
```

Frontend will start at: **http://localhost:4200**

## 🎯 First Steps

### 1. Create Admin User
1. Register a new user at: http://localhost:4200/register
2. Connect to database and promote to admin:
```sql
UPDATE users SET role = 'ADMIN' WHERE email = 'your@email.com';
```

### 2. Add Restaurants (As Admin)
1. Login with admin account
2. Click "Admin Dashboard"
3. Add sample restaurants and menu items through the admin panel

### 3. Place Test Order (As Customer)
1. Register a new customer account
2. Browse restaurants
3. Add items to cart
4. Add delivery address
5. Place order

### 4. Validate Orders (As Admin)
1. Go to Admin Dashboard
2. View pending orders
3. Click "Validate Order" to approve

## 📝 Sample Data SQL (Optional)

Run this to add sample data:

```sql
-- Insert sample restaurant
INSERT INTO restaurants (name, description, address, city, phone_number, cuisine_type, delivery_fee, estimated_delivery_time, rating, total_reviews, is_active, created_at, updated_at)
VALUES 
('Pizza Palace', 'Best pizza in town', '123 Main St', 'New York', '555-0100', 'Italian', 5.99, 30, 4.5, 120, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Burger House', 'Gourmet burgers and fries', '456 Oak Ave', 'New York', '555-0101', 'American', 3.99, 25, 4.7, 200, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Insert sample menu items (replace restaurant_id with actual IDs)
INSERT INTO menu_items (name, description, price, category, is_available, is_vegetarian, is_vegan, preparation_time, restaurant_id, created_at, updated_at)
VALUES 
('Margherita Pizza', 'Classic tomato and mozzarella', 12.99, 'Main Course', true, true, false, 15, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Pepperoni Pizza', 'Spicy pepperoni with cheese', 14.99, 'Main Course', true, false, false, 15, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Classic Burger', 'Beef patty with lettuce and tomato', 9.99, 'Main Course', true, false, false, 12, 2, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);
```

## 🔍 Testing Endpoints

Test backend API using curl or Postman:

```bash
# Register user
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "firstName": "John",
    "lastName": "Doe",
    "phoneNumber": "555-1234"
  }'

# Get all restaurants
curl http://localhost:8080/api/restaurants
```

## ⚡ Troubleshooting

### Backend won't start
- Check PostgreSQL is running
- Verify database credentials in `application.properties`
- Ensure Java 17+ is installed

### Frontend won't start
- Delete `node_modules` and run `npm install` again
- Check Node.js version (18+)
- Clear npm cache: `npm cache clean --force`

### Database connection error
- Verify PostgreSQL service is running
- Check username/password in application.properties
- Ensure database exists

## 📱 Application Flow

1. **Customer Journey**:
   - Register/Login → Browse Restaurants → View Menu → Add to Cart → Checkout → Track Order

2. **Admin Journey**:
   - Login → View Pending Orders → Validate Orders → Update Status → Monitor All Orders

## 🎨 Features Overview

### Customer Features
✅ User registration & authentication  
✅ Browse restaurants by city/cuisine  
✅ View restaurant menus with categories  
✅ Shopping cart functionality  
✅ Multiple delivery addresses  
✅ Order placement with payment method selection  
✅ Real-time order tracking  
✅ Order history  

### Admin Features
✅ Order validation workflow  
✅ Order status management  
✅ Restaurant management (CRUD)  
✅ Menu item management (CRUD)  
✅ Order filtering and search  
✅ Dashboard with statistics  

### Technical Features
✅ JWT authentication  
✅ Role-based access control  
✅ Responsive design with Tailwind CSS  
✅ RESTful API architecture  
✅ PostgreSQL with JPA/Hibernate  
✅ Angular standalone components  
✅ HTTP interceptors  
✅ Route guards  

## 🎯 Next Steps

1. **Add Image Upload**: Integrate file upload for restaurant and menu item images
2. **Real-time Updates**: Add WebSocket support for live order status updates
3. **Payment Integration**: Integrate Stripe or PayPal for online payments
4. **Reviews & Ratings**: Allow customers to rate restaurants and dishes
5. **Search & Filters**: Advanced search with filters for cuisine, price, rating
6. **Notifications**: Email/SMS notifications for order updates
7. **Analytics**: Admin analytics dashboard with charts
8. **Delivery Tracking**: GPS tracking for delivery drivers

Enjoy your food delivery app! 🍕🍔🍜
