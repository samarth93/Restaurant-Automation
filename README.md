# Restaurant Management Platform

## Complete Full-Stack Application

### Overview
A comprehensive multi-tenant restaurant management platform with:
- **Backend**: Spring Boot 3.x + MongoDB Atlas + JWT Authentication
- **Frontend**: Next.js 14 + TypeScript + Tailwind CSS

### Features
- ✅ Multi-tenant architecture with workspace isolation
- ✅ Role-based access control (Admin & Owner)
- ✅ QR code-based digital menu system
- ✅ Real-time order management
- ✅ Customer data collection
- ✅ Analytics dashboard with charts
- ✅ Responsive mobile-first design

---

## Quick Start Guide

### Prerequisites
- Java 17+
- Node.js 18+
- Maven 3.6+
- MongoDB Atlas account

### 1. Backend Setup

```bash
cd backend

# Create admin user in MongoDB (required for first login)
# Connect to your MongoDB Atlas and run:
# db.users.insertOne({
#   email: "admin@restaurant.com",
#   role: "ADMIN",
#   passwordHash: "$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy",
#   createdAt: new Date()
# });

# Build and run
mvn clean install
mvn spring-boot:run
```

Backend will run on: **http://localhost:8080**

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev
```

Frontend will run on: **http://localhost:3000**

### 3. Login & Test

1. Navigate to http://localhost:3000
2. Login with:
   - **Email**: admin@restaurant.com
   - **Password**: admin123
3. Create a workspace and owner account
4. Logout and login as owner to manage menu
5. Access public menu via: http://localhost:3000/menu/{workspaceId}

---

## Architecture

### Backend Architecture
```
Spring Boot Application
├── Security Layer (JWT + Spring Security)
├── Controllers (REST API)
├── Services (Business Logic)
├── Repositories (MongoDB Access)
└── Models (Data Entities)
```

### Frontend Architecture
```
Next.js Application (App Router)
├── Auth Context (JWT Management)
├── API Client (Axios)
├── Role-based Routes
│   ├── /admin/* (Admin Dashboard)
│   ├── /owner/* (Owner Dashboard)
│   └── /menu/* (Public Menu)
└── Components (Reusable UI)
```

### Database Schema
- **users** - Authentication and roles
- **workspaces** - Restaurant instances
- **menuItems** - Menu items per workspace
- **customers** - Customer information
- **orders** - Order history with items

---

## API Endpoints

### Authentication
```
POST /api/auth/login
```

### Admin (Workspace Management)
```
POST   /api/admin/workspaces
GET    /api/admin/workspaces
GET    /api/admin/workspaces/{id}
DELETE /api/admin/workspaces/{id}
```

### Owner (Menu Management)
```
GET    /api/owner/menu?workspaceId={id}
POST   /api/owner/menu?workspaceId={id}
PUT    /api/owner/menu/{itemId}?workspaceId={id}
DELETE /api/owner/menu/{itemId}?workspaceId={id}
```

### Public (No Auth Required)
```
GET  /api/menu/{workspaceId}
POST /api/orders
```

### Analytics
```
GET /api/analytics/daily?workspaceId={id}
GET /api/analytics/weekly?workspaceId={id}
GET /api/analytics/yearly?workspaceId={id}
```

---

## User Flows

### Admin Flow
1. Login as admin
2. View all workspaces
3. Create new workspace + owner account
4. Generate QR codes for tables
5. Delete workspaces when needed

### Owner Flow
1. Login as owner
2. View dashboard statistics
3. Manage menu items (add/edit/delete)
4. View analytics (charts and data)
5. See order history

### Customer Flow
1. Scan QR code at table
2. Browse menu by category
3. Add items to cart
4. Enter contact information
5. Submit order
6. Receive confirmation

---

## Security Features

- **JWT Authentication**: Stateless token-based auth
- **Password Encryption**: BCrypt hashing
- **Role-based Access**: Admin and Owner roles
- **Data Isolation**: Workspace-level security
- **CORS Protection**: Configured for frontend origin
- **Token Expiry**: 24-hour token lifetime

---

## Technology Highlights

### Backend
- Spring Boot 3.2.0
- Spring Security
- Spring Data MongoDB
- JJWT for JWT tokens
- Lombok for boilerplate reduction
- Maven for dependency management

### Frontend
- Next.js 14 (App Router)
- TypeScript for type safety
- Tailwind CSS for styling
- Axios for HTTP requests
- Recharts for analytics visualization
- React Hot Toast for notifications
- QRCode.react for QR generation

---

## Development Workflow

### Backend Development
```bash
cd backend
mvn spring-boot:run  # Hot reload enabled
```

### Frontend Development
```bash
cd frontend
npm run dev  # Fast refresh enabled
```

### Testing
```bash
# Backend
cd backend
mvn test

# Frontend  
cd frontend
npm run lint
```

---

## Deployment Considerations

### Backend Deployment
- Deploy to Railway, Render, or AWS
- Set environment variables:
  - `JWT_SECRET` (production secret)
  - `MONGO_URI` (if different)
- Update CORS allowed origins

### Frontend Deployment
- Deploy to Vercel (recommended)
- Set environment variable:
  - `NEXT_PUBLIC_API_URL` (production backend URL)
- Configure custom domain

### MongoDB Atlas
- Whitelist deployment server IPs
- Enable authentication
- Regular backups recommended

---

## Project Status

✅ **Completed**
- Backend REST API with all endpoints
- Frontend with all pages and features
- Authentication and authorization
- Menu management system
- Order processing
- Analytics dashboard
- Public menu access
- QR code generation

🚧 **Recommended Enhancements**
- Image upload to cloud storage (S3/Cloudinary)
- Real-time order notifications (WebSocket)
- Email notifications for orders
- Payment gateway integration
- Multi-language support
- Advanced analytics filters
- Owner management (multiple owners per workspace)

---

## File Structure

```
Restaurant Management/
├── backend/
│   ├── src/main/java/com/restaurant/
│   │   ├── config/
│   │   ├── controller/
│   │   ├── dto/
│   │   ├── model/
│   │   ├── repository/
│   │   ├── security/
│   │   ├── service/
│   │   └── RestaurantApplication.java
│   ├── src/main/resources/
│   │   └── application.properties
│   ├── pom.xml
│   └── README.md
├── frontend/
│   ├── app/
│   │   ├── (admin)/
│   │   ├── (owner)/
│   │   ├── login/
│   │   ├── menu/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   ├── lib/
│   ├── types/
│   ├── package.json
│   ├── next.config.js
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   └── README.md
└── README.md (this file)
```

---

## Support & Documentation

- **Backend README**: `backend/README.md`
- **Frontend README**: `frontend/README.md`
- **API Documentation**: Use Postman collection (can be generated)
- **Database Schema**: See specification in comments

---

## Contributors
- Developed as a full-stack demonstration project
- MongoDB Atlas for database hosting
- Spring Boot & Next.js frameworks

---

## License
This is a demonstration project for educational and portfolio purposes.

---

**Happy Coding! 🚀**
