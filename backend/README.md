# Restaurant Management Platform - Backend

## Overview
Spring Boot backend for multi-tenant restaurant management system with MongoDB Atlas.

## Technology Stack
- Java 17+
- Spring Boot 3.2.0
- Spring Security with JWT
- MongoDB (Atlas)
- Maven

## Prerequisites
- Java 17 or higher
- Maven 3.6+
- MongoDB Atlas account (URI provided in application.properties)

## Setup Instructions

### 1. Build the Project
```bash
cd backend
mvn clean install
```

### 2. Create Initial Admin User
Before starting the application, you need to manually create an admin user in MongoDB. Connect to your MongoDB Atlas database and run:

```javascript
db.users.insertOne({
  email: "admin@restaurant.com",
  role: "ADMIN",
  passwordHash: "$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy", // password: admin123
  createdAt: new Date(),
  lastLogin: null
});
```

### 3. Run the Application
```bash
mvn spring-boot:run
```

The server will start on `http://localhost:8080`

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login (Admin/Owner)

### Admin Workspace Management (Requires ADMIN role)
- `POST /api/admin/workspaces` - Create workspace and owner account
- `GET /api/admin/workspaces` - List all workspaces
- `GET /api/admin/workspaces/{id}` - Get workspace details
- `DELETE /api/admin/workspaces/{id}` - Delete workspace

### Owner Menu Management (Requires OWNER role)
- `GET /api/owner/menu?workspaceId={id}` - Get workspace menu items
- `POST /api/owner/menu?workspaceId={id}` - Add menu item
- `PUT /api/owner/menu/{id}?workspaceId={id}` - Update menu item
- `DELETE /api/owner/menu/{id}?workspaceId={id}` - Delete menu item

### Public Menu Access (No authentication)
- `GET /api/menu/{workspaceId}` - Get public menu
- `POST /api/orders` - Submit order with customer data

### Analytics (Requires OWNER role)
- `GET /api/analytics/daily?workspaceId={id}` - Daily statistics
- `GET /api/analytics/weekly?workspaceId={id}` - Weekly statistics
- `GET /api/analytics/yearly?workspaceId={id}` - Yearly statistics

## Authentication
All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Project Structure
```
src/main/java/com/restaurant/
├── config/          # Security and CORS configuration
├── controller/      # REST controllers
├── dto/             # Data transfer objects
├── model/           # MongoDB entities
├── repository/      # MongoDB repositories
├── security/        # JWT authentication
└── service/         # Business logic
```

## Configuration
Key configurations in `application.properties`:
- MongoDB URI and database name
- JWT secret and expiration
- Server port
- File upload limits

## Security Features
- JWT-based authentication
- Role-based access control (ADMIN, OWNER)
- Password encryption with BCrypt
- Workspace-level data isolation
- CORS configuration for frontend

## Testing
```bash
mvn test
```

## Default Credentials
- **Admin**: admin@restaurant.com / admin123

## Notes
- Change JWT secret in production
- Update CORS allowed origins for production deployment
- Ensure MongoDB Atlas IP whitelist includes your deployment server
