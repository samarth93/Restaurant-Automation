# Restaurant Management Platform - Frontend

## Overview
Next.js frontend for multi-tenant restaurant management system with role-based access control.

## Technology Stack
- Next.js 14+ (App Router)
- React 18
- TypeScript
- Tailwind CSS
- Axios for API calls
- Recharts for analytics
- React Hot Toast for notifications

## Prerequisites
- Node.js 18+ and npm/yarn
- Running Spring Boot backend on http://localhost:8080

## Setup Instructions

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Environment Configuration
The `.env.local` file is already configured with:
```
NEXT_PUBLIC_API_URL=http://localhost:8080/api
```

Update this if your backend runs on a different URL.

### 3. Run Development Server
```bash
npm run dev
```

The application will start on `http://localhost:3000`

### 4. Build for Production
```bash
npm run build
npm start
```

## Features

### Authentication
- **Login Page** (`/login`)
  - Single login for both Admin and Owner roles
  - Role-based automatic redirection
  - JWT token storage

### Admin Dashboard (`/admin/*`)
- View all workspaces
- Create new workspace with owner account
- Delete workspaces
- QR code generation for each workspace

### Owner Dashboard (`/owner/*`)
- View workspace statistics
- Menu management (CRUD operations)
- Analytics with charts (daily/weekly/yearly)
- Order history

### Public Menu (`/menu/[workspaceId]`)
- QR code accessible menu
- Shopping cart functionality
- Customer data collection
- Order submission

## Project Structure
```
app/
├── (auth)/
│   ├── login/
│   │   └── page.tsx
│   └── layout.tsx
├── (admin)/
│   ├── dashboard/
│   ├── workspaces/
│   └── layout.tsx
├── (owner)/
│   ├── dashboard/
│   ├── menu/
│   ├── analytics/
│   └── layout.tsx
├── menu/[workspaceId]/
│   └── page.tsx
├── layout.tsx
└── page.tsx

components/
├── ui/              # Reusable UI components
├── AdminSidebar.tsx
├── OwnerSidebar.tsx
├── MenuCard.tsx
└── ...

lib/
├── api.ts           # API client with axios
├── auth.tsx         # Authentication context
└── utils.ts         # Utility functions

types/
└── index.ts         # TypeScript interfaces
```

## Default Login Credentials

### Admin
- Email: `admin@restaurant.com`
- Password: `admin123`

After logging in as admin, you can create workspaces with owner accounts.

## Key Features Implementation

### Authentication Flow
1. User logs in through `/login`
2. JWT token stored in localStorage
3. Token automatically attached to all API requests
4. Role-based route protection via middleware
5. Automatic redirection on unauthorized access

### Data Isolation
- Owners can only access their workspace data
- API requests include workspace verification
- JWT contains userId and role information

### Menu Management
- Add, edit, delete menu items
- Toggle availability
- Image upload support
- Category-based organization

### Analytics
- Time-range selector (Day/Week/Year)
- Revenue and order charts
- Popular items by category
- Recent orders table

### Public Menu
- Mobile-first responsive design
- Real-time cart updates
- Customer information collection
- Order confirmation

## API Integration
All API calls go through the centralized `api.ts` client:
- Automatic JWT token injection
- Error handling and 401 redirect
- TypeScript type safety
- Response/request interceptors

## Styling
- Tailwind CSS with custom theme
- Minimalist neutral design
- Mobile-responsive
- Consistent spacing and typography
- Inter font family

## Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Notes
- Install dependencies before running
- Backend must be running on port 8080
- Browser must support localStorage
- Mobile browsers may require HTTPS for production
