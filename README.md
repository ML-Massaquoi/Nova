# Food Delivery Application

A full-stack food ordering and delivery application built with Spring Boot, PostgreSQL, Angular 20, and Tailwind CSS.

## 🚀 Features

### Customer Features
- User registration and authentication with JWT
- Browse restaurants and menu items
- Add items to cart
- Place orders with delivery address selection
- Track order status in real-time
- View order history

### Admin Features
- Admin dashboard for order management
- Validate and approve pending orders
- Update order status (Validated, Confirmed, Preparing, Out for Delivery, Delivered)
- Manage restaurants and menu items
- View all orders with filtering options

### Technical Features
- **Backend**: Spring Boot 3.2 with PostgreSQL
- **Frontend**: Angular 20 with Tailwind CSS
- **Security**: JWT authentication with role-based access control
- **Build Tool**: Gradle for backend
- **Styling**: Ultra-modern UI with Tailwind CSS

## 📋 Prerequisites

- Java 17 or higher
- Node.js 18+ and npm
- PostgreSQL 12+
- Gradle (or use Gradle wrapper)

## 🛠️ Setup Instructions

### Database Setup

1. Create PostgreSQL database:
```sql
CREATE DATABASE fooddeliverydb;
```

2. Update database credentials in `backend/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/fooddeliverydb
spring.datasource.username=your_username
spring.datasource.password=your_password
```

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Build the project:
```bash
./gradlew build
```

3. Run the application:
```bash
./gradlew bootRun
```

The backend will start on `http://localhost:8080`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will start on `http://localhost:4200`

## 🎯 Usage

### Creating an Admin User

To create an admin user, you can either:

1. Register as a normal user and manually update the role in the database:
```sql
UPDATE users SET role = 'ADMIN' WHERE email = 'admin@example.com';
```

2. Or create the user directly in the database with hashed password

### Default Test Data

You can add sample restaurants and menu items through the admin dashboard after logging in as an admin.

## 📁 Project Structure

```
Noxa/
├── backend/                    # Spring Boot Application
│   ├── src/main/java/com/fooddelivery/
│   │   ├── config/            # Security & App Configuration
│   │   ├── controller/        # REST API Controllers
│   │   ├── dto/               # Data Transfer Objects
│   │   ├── entity/            # JPA Entities
│   │   ├── repository/        # JPA Repositories
│   │   ├── security/          # JWT & Security Components
│   │   └── service/           # Business Logic
│   └── src/main/resources/
│       └── application.properties
│
└── frontend/                   # Angular Application
    ├── src/app/
    │   ├── components/        # UI Components
    │   │   ├── login/
    │   │   ├── register/
    │   │   ├── home/
    │   │   ├── restaurant-menu/
    │   │   ├── cart/
    │   │   ├── my-orders/
    │   │   └── admin-dashboard/
    │   ├── guards/            # Route Guards
    │   ├── interceptors/      # HTTP Interceptors
    │   ├── models/            # TypeScript Models
    │   └── services/          # API Services
    └── tailwind.config.js
```

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Restaurants
- `GET /api/restaurants` - Get all restaurants
- `GET /api/restaurants/{id}` - Get restaurant by ID
- `GET /api/menu-items/restaurant/{id}` - Get menu items by restaurant

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/my-orders` - Get user's orders
- `GET /api/orders/{id}` - Get order by ID

### Admin (Requires ADMIN role)
- `GET /api/admin/orders` - Get all orders
- `GET /api/admin/orders/pending` - Get pending orders
- `PUT /api/admin/orders/{id}/status` - Update order status
- `POST /api/admin/restaurants` - Create restaurant
- `PUT /api/admin/restaurants/{id}` - Update restaurant
- `POST /api/admin/menu-items` - Create menu item

### Addresses
- `GET /api/addresses` - Get user's addresses
- `POST /api/addresses` - Add new address
- `PUT /api/addresses/{id}` - Update address
- `DELETE /api/addresses/{id}` - Delete address

## 🎨 Order Flow

1. **Customer places order** → Status: `PENDING`
2. **Admin validates order** → Status: `VALIDATED`
3. **Restaurant confirms** → Status: `CONFIRMED`
4. **Food preparation** → Status: `PREPARING`
5. **Ready for pickup** → Status: `READY`
6. **Out for delivery** → Status: `OUT_FOR_DELIVERY`
7. **Order delivered** → Status: `DELIVERED`

## 🔒 Security

- JWT-based authentication
- Password encryption using BCrypt
- Role-based access control (CUSTOMER, ADMIN)
- Protected routes in both frontend and backend
- CORS configuration for Angular integration

## 🎨 UI Highlights

- Modern, responsive design with Tailwind CSS
- Smooth animations and transitions
- Beautiful gradient backgrounds
- Interactive cards and buttons
- Real-time cart updates
- Status badges with color coding
- Mobile-friendly layout

## 📝 License

This project is licensed under the MIT License.

## 👥 Contributors

Built as a demonstration of full-stack development with modern technologies.

## 🆘 Support

For issues or questions, please create an issue in the repository.
