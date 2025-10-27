# Restaurant Management Platform - Complete Setup Guide

## 📋 Prerequisites

Before starting, ensure you have the following installed:

### Backend Requirements
- **Java 17 or higher** - [Download](https://www.oracle.com/java/technologies/downloads/)
- **Maven 3.6+** - [Download](https://maven.apache.org/download.cgi)
- **MongoDB Atlas Account** - Already configured in the project

### Frontend Requirements
- **Node.js 18+** - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)

### Verify Installation
```bash
java -version
mvn -version
node -version
npm -version
```

---

## 🚀 Quick Start (Automated)

### Option 1: Use the Setup Script (Recommended for Linux/Mac)

```bash
cd "Restaurant Management"
./setup.sh
```

This will:
1. Install backend dependencies
2. Install frontend dependencies
3. Provide instructions for creating the admin user

---

## 🔧 Manual Setup

### Step 1: Setup MongoDB Admin User

**IMPORTANT**: You must create an admin user before starting the application.

1. Go to [MongoDB Atlas](https://cloud.mongodb.com/)
2. Connect to your database: `restaurant_platform`
3. Open the MongoDB Shell or use Compass
4. Run this command:

```javascript
db.users.insertOne({
  email: "admin@restaurant.com",
  role: "ADMIN",
  passwordHash: "$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy",
  createdAt: new Date(),
  lastLogin: null
});
```

This creates an admin user with:
- **Email**: admin@restaurant.com
- **Password**: admin123

---

### Step 2: Setup Backend

```bash
cd backend

# Install dependencies and build
mvn clean install

# Run the application
mvn spring-boot:run
```

The backend will start on: **http://localhost:8080**

You should see:
```
Started RestaurantApplication in X.XXX seconds
```

**Keep this terminal running.**

---

### Step 3: Setup Frontend

Open a **new terminal** and run:

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will start on: **http://localhost:3000**

You should see:
```
✓ Ready in X.Xs
```

**Keep this terminal running.**

---

## 🎯 First Time Usage

### 1. Login as Admin

1. Open your browser and go to: **http://localhost:3000**
2. You'll be redirected to the login page
3. Enter credentials:
   - Email: `admin@restaurant.com`
   - Password: `admin123`
4. Click **Sign in**

### 2. Create a Workspace

1. After login, you'll see the Admin Dashboard
2. Click **Create Workspace**
3. Fill in the form:
   - **Workspace Name**: e.g., "My Restaurant"
   - **Owner Email**: e.g., "owner@restaurant.com"
   - **Owner Password**: e.g., "owner123"
4. Click **Create Workspace**

A unique QR code will be generated for this workspace!

### 3. Login as Owner

1. Logout from admin account
2. Login with the owner credentials you just created
3. You'll see the Owner Dashboard with:
   - Dashboard statistics
   - Menu management link
   - Analytics link
   - Public menu URL

### 4. Add Menu Items

1. Go to **Menu** from the navigation
2. Click **Add Menu Item**
3. Fill in the details:
   - Name
   - Description
   - Price
   - Category (e.g., "Appetizers", "Main Course", "Desserts")
   - Ingredients (comma-separated)
   - Image URL (optional)
4. Click **Create**

### 5. Access Public Menu

1. Copy the public menu link from the owner dashboard
2. Open it in a new browser tab/window (or on a mobile device)
3. You'll see the customer-facing menu
4. Test the ordering flow:
   - Browse menu items
   - Add items to cart
   - Proceed to checkout
   - Enter customer details
   - Place order

---

## 📱 Testing the Complete Flow

### Complete User Journey

1. **Admin Creates Workspace** ✓
   - Admin logs in
   - Creates workspace with owner account
   - QR code generated

2. **Owner Manages Menu** ✓
   - Owner logs in
   - Adds menu items with details
   - Sets availability

3. **Customer Orders** ✓
   - Customer scans QR code (or visits menu URL)
   - Browses menu
   - Adds items to cart
   - Provides contact information
   - Places order

4. **Owner Views Analytics** ✓
   - Owner views dashboard statistics
   - Checks analytics page for trends
   - Sees order history

---

## 🔑 Default Credentials

### Admin Account
- **Email**: admin@restaurant.com
- **Password**: admin123
- **Access**: Create/delete workspaces, manage all data

### Owner Account (After Creation)
- **Email**: (Whatever you set during workspace creation)
- **Password**: (Whatever you set during workspace creation)
- **Access**: Manage menu, view orders, analytics for their workspace only

---

## 🌐 URLs Reference

| Service | URL | Purpose |
|---------|-----|---------|
| Frontend | http://localhost:3000 | Main application |
| Login | http://localhost:3000/login | Login page |
| Admin Dashboard | http://localhost:3000/admin/dashboard | Admin panel |
| Owner Dashboard | http://localhost:3000/owner/dashboard | Owner panel |
| Public Menu | http://localhost:3000/menu/{workspaceId} | Customer menu |
| Backend API | http://localhost:8080/api | REST API |

---

## 🛠 Troubleshooting

### Backend Issues

**Error: Cannot connect to MongoDB**
- Check if the MongoDB URI in `application.properties` is correct
- Verify your IP is whitelisted in MongoDB Atlas
- Check if the database name is correct

**Error: Port 8080 already in use**
```bash
# Find and kill the process
lsof -ti:8080 | xargs kill -9
```

**Error: Admin user not found**
- Make sure you created the admin user in MongoDB (Step 1)
- Verify the email and password hash are correct

### Frontend Issues

**Error: Cannot connect to backend**
- Make sure backend is running on port 8080
- Check `.env.local` file has correct API URL
- Verify CORS is enabled in backend

**Error: Module not found**
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Error: Port 3000 already in use**
```bash
# Kill the process
lsof -ti:3000 | xargs kill -9

# Or use a different port
PORT=3001 npm run dev
```

### Common Issues

**Cannot login**
- Clear browser cache and localStorage
- Check browser console for errors
- Verify backend is running and accessible

**Menu items not showing**
- Make sure items are marked as "available"
- Check if workspaceId is correct
- Verify menu items exist for that workspace

**Orders not creating**
- Check customer form is filled completely
- Verify cart is not empty
- Check backend logs for errors

---

## 📊 Database Collections

The application uses these MongoDB collections:

- **users** - Admin and owner accounts
- **workspaces** - Restaurant workspaces
- **menuItems** - Menu items per workspace
- **customers** - Customer information
- **orders** - Order history

---

## 🔐 Security Notes

### Development
- JWT secret in `application.properties` is for development only
- Default admin password should be changed
- CORS is open to localhost

### Production
1. Change JWT secret to a strong random value
2. Update MongoDB Atlas IP whitelist
3. Configure CORS for your production domain
4. Use HTTPS for both frontend and backend
5. Set strong passwords for all accounts
6. Enable rate limiting on API endpoints

---

## 📈 Next Steps

After setup, you can:

1. **Customize the UI**
   - Edit Tailwind config in `frontend/tailwind.config.js`
   - Modify colors, fonts, and styling

2. **Add Features**
   - Image upload to cloud storage (S3/Cloudinary)
   - Real-time order notifications
   - Payment gateway integration
   - Email notifications

3. **Deploy**
   - Backend: Railway, Render, AWS
   - Frontend: Vercel, Netlify
   - Database: MongoDB Atlas (already setup)

---

## 📞 Support

If you encounter issues:

1. Check the error logs in both terminals
2. Review this guide and README files
3. Check if all prerequisites are met
4. Verify network connectivity

---

## ✅ Setup Checklist

- [ ] Java 17+ installed
- [ ] Maven 3.6+ installed
- [ ] Node.js 18+ installed
- [ ] MongoDB admin user created
- [ ] Backend running on port 8080
- [ ] Frontend running on port 3000
- [ ] Can login as admin
- [ ] Created at least one workspace
- [ ] Can login as owner
- [ ] Added menu items
- [ ] Tested public menu
- [ ] Placed a test order

---

**Congratulations! Your Restaurant Management Platform is ready to use! 🎉**
