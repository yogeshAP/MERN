# Tractor Showroom Management System

A comprehensive full-stack MERN (MongoDB, Express, React, Node.js) application for managing tractor showroom operations including sales, purchases, spare parts inventory, and billing.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [System Architecture](#system-architecture)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Authentication](#authentication)
- [Database Models](#database-models)
- [API Endpoints](#api-endpoints)
- [Usage Guide](#usage-guide)
- [Seeding Sample Data](#seeding-sample-data)
- [Development](#development)

---

## Overview

The Tractor Showroom Management System is a modern web application designed to streamline the operations of a tractor showroom. It provides an integrated platform for managing:

- **Tractor Inventory**: Track and manage tractor models, specifications, and stock levels
- **Sales Management**: Record and manage customer sales transactions
- **Purchase Management**: Track purchases from suppliers and manufacturers
- **Spare Parts**: Maintain spare parts inventory with categorization
- **Billing System**: Generate and manage bills for all transaction types
- **User Authentication**: Secure user authentication with JWT tokens

The system automatically synchronizes inventory levels when sales or purchases are recorded, ensuring real-time accuracy.

---

## Features

### 🔐 Security
- JWT (JSON Web Token) based authentication
- Password hashing with bcryptjs
- Protected routes for all showroom operations
- Secure token storage in browser localStorage

### 📦 Inventory Management
- Real-time inventory tracking for tractors
- Automatic inventory sync on sales/purchases
- Spare parts categorization and management
- Low stock monitoring capabilities

### 💼 Operations
- **Sales Module**: Record customer sales with automatic inventory decrement
- **Purchase Module**: Track supplier purchases with automatic inventory increment
- **Billing System**: Auto-generated bill numbers with flexible bill types
- **Spare Parts**: Comprehensive parts inventory with supplier information

### ✏️ CRUD Operations
- Full Create, Read, Update, Delete functionality
- Edit existing records with visual feedback
- Batch operations support
- Form validation on all inputs

### 🎨 User Interface
- Responsive sidebar navigation
- Clean, intuitive table-based layouts
- Real-time form switching between Add/Edit modes
- Status indicators for transactions
- Professional styling with CSS

---

## System Architecture

```
┌─────────────────────────────────┐
│   React Frontend (Vite)         │
│  - Login/Signup Pages           │
│  - Showroom Management Pages    │
│  - AuthContext for State        │
│  - Protected Routes             │
└────────────┬────────────────────┘
             │ HTTP/REST API
             │ JWT Authorization
┌────────────▼────────────────────┐
│   Express Backend               │
│  - Auth Routes                  │
│  - CRUD Routes                  │
│  - Auth Middleware              │
│  - Error Handling               │
└────────────┬────────────────────┘
             │ Mongoose ODM
┌────────────▼────────────────────┐
│   MongoDB Database              │
│  - Users Collection             │
│  - Tractors Collection          │
│  - Sales Collection             │
│  - Purchases Collection         │
│  - SpareParts Collection        │
│  - Bills Collection             │
└─────────────────────────────────┘
```

---

## Technology Stack

### Frontend
- **React 18.2** - UI library with hooks
- **Vite 5.0** - Fast build tool with HMR
- **React Router 6.x** - Client-side routing
- **Context API** - State management for authentication

### Backend
- **Node.js** - JavaScript runtime
- **Express 5.2** - Web framework
- **Mongoose 9.2** - MongoDB ODM
- **JWT (jsonwebtoken)** - Token authentication
- **bcryptjs** - Password hashing

### Database
- **MongoDB** - NoSQL document database

### Tools & Services
- **Nodemon** - Development server auto-reload
- **Git** - Version control
- **Docker & Docker Compose** - Containerization (optional)

---

## Project Structure

```
MERN/
├── server/
│   ├── models/
│   │   ├── User.js                 # User model with auth
│   │   ├── Tractor.js              # Tractor inventory model
│   │   ├── Sale.js                 # Sales transaction model
│   │   ├── Purchase.js             # Purchase order model
│   │   ├── SparePart.js            # Spare parts model
│   │   ├── Bill.js                 # Billing model
│   │   └── Todo.js                 # Todo model (example)
│   ├── routes/
│   │   ├── auth.js                 # Authentication routes
│   │   ├── tractors.js             # Tractor CRUD routes
│   │   ├── sales.js                # Sales CRUD routes
│   │   ├── purchases.js            # Purchase CRUD routes
│   │   ├── spare-parts.js          # Spare parts CRUD routes
│   │   ├── bills.js                # Billing CRUD routes
│   │   └── todos.js                # Todo routes
│   ├── middleware/
│   │   └── auth.js                 # JWT verification middleware
│   ├── scripts/
│   │   └── seed.js                 # Database seeding script
│   ├── .env                        # Environment variables
│   ├── index.js                    # Express app entry
│   └── package.json
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx           # Login page
│   │   │   ├── Signup.jsx          # Sign up page
│   │   │   ├── Dashboard.jsx       # Dashboard
│   │   │   ├── Tractors.jsx        # Tractor management
│   │   │   ├── Sales.jsx           # Sales management
│   │   │   ├── Purchases.jsx       # Purchase management
│   │   │   ├── SpareParts.jsx      # Spare parts management
│   │   │   └── Bills.jsx           # Billing management
│   │   ├── components/
│   │   │   ├── ProtectedRoute.jsx  # Route protection wrapper
│   │   │   └── [other components]
│   │   ├── context/
│   │   │   └── AuthContext.jsx     # Authentication context
│   │   ├── api.js                  # API helper functions
│   │   ├── App.jsx                 # Main app component
│   │   ├── main.jsx                # Entry point
│   │   ├── index.css               # Global styles
│   │   └── Todos.jsx               # Todo component
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── docker-compose.yml              # Docker composition
├── Dockerfile                      # Docker image
├── README.md                       # Project README
├── SHOWROOM_README.md             # This file
└── .gitignore
```

---

## Getting Started

### Prerequisites
- Node.js 16+ and npm
- MongoDB 5.0+
- Git

### Installation

1. **Clone the repository**
   ```bash
   cd C:/MERN
   ```

2. **Install backend dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../client
   npm install
   ```

4. **Configure environment variables**
   
   Create `.env` file in `server/` directory:
   ```
   MONGODB_URI=mongodb://localhost:27017/mern_showroom
   PORT=5000
   JWT_SECRET=your-secret-key-change-in-production
   SKIP_DB=false
   ```

### Running the Application

1. **Start MongoDB** (if not using Docker)
   ```bash
   mongod
   ```

2. **Start the backend server**
   ```bash
   cd server
   npm run dev
   ```
   Server runs on `http://localhost:5000`

3. **Start the frontend development server** (in a new terminal)
   ```bash
   cd client
   npm run dev
   ```
   Client runs on `http://localhost:5175`

4. **Open in browser**
   ```
   http://localhost:5175
   ```

---

## Authentication

### Overview
The system uses JWT (JSON Web Token) based authentication:

1. **User Registration**: New user creates account with email and password
2. **Password Hashing**: Passwords are securely hashed using bcryptjs
3. **Token Generation**: On login, a JWT token is generated and sent to the client
4. **Token Storage**: Token is stored in browser's localStorage
5. **Protected Requests**: All API requests include the token in Authorization header
6. **Token Verification**: Backend middleware verifies token on protected endpoints

### Authentication Endpoints

- **POST `/api/auth/signup`**
  - Register new user
  - Body: `{ email: string, password: string }`
  - Returns: `{ user, token }`

- **POST `/api/auth/login`**
  - Login existing user
  - Body: `{ email: string, password: string }`
  - Returns: `{ user, token }`

- **GET `/api/auth/me`** (Protected)
  - Get current user info
  - Returns: `{ user }`

### Test Credentials (After Seeding)
```
Email: demo@showroom.com
Password: demo123
```

---

## Database Models

### User Model
```javascript
{
  email: String (unique),
  password: String (hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### Tractor Model
```javascript
{
  model: String,
  manufacturer: String,
  price: Number,
  specifications: String,
  quantity: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Sale Model
```javascript
{
  tractorId: ObjectId (ref: Tractor),
  quantity: Number,
  pricePerUnit: Number,
  totalPrice: Number,
  customerName: String,
  paymentStatus: String (pending/completed),
  createdAt: Date,
  updatedAt: Date
}
```

### Purchase Model
```javascript
{
  tractorId: ObjectId (ref: Tractor),
  quantity: Number,
  costPerUnit: Number,
  totalCost: Number,
  supplierName: String,
  paymentStatus: String (pending/completed),
  createdAt: Date,
  updatedAt: Date
}
```

### SparePart Model
```javascript
{
  name: String,
  part_code: String,
  category: String,
  price: Number,
  quantity: Number,
  supplier: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Bill Model
```javascript
{
  billNumber: String (auto-generated),
  billType: String (sale/purchase/spare_parts),
  itemName: String,
  totalAmount: Number,
  grandTotal: Number,
  partyName: String,
  paymentStatus: String (pending/completed),
  notes: String,
  createdAt: Date,
  updatedAt: Date
}
```

---

## API Endpoints

### Tractors
| Method | Endpoint | Protected | Description |
|--------|----------|-----------|-------------|
| GET | `/api/tractors` | Yes | Get all tractors |
| POST | `/api/tractors` | Yes | Create new tractor |
| PUT | `/api/tractors/:id` | Yes | Update tractor |
| DELETE | `/api/tractors/:id` | Yes | Delete tractor |

### Sales
| Method | Endpoint | Protected | Description |
|--------|----------|-----------|-------------|
| GET | `/api/sales` | Yes | Get all sales |
| POST | `/api/sales` | Yes | Create new sale |
| PUT | `/api/sales/:id` | Yes | Update sale |
| DELETE | `/api/sales/:id` | Yes | Delete sale |

### Purchases
| Method | Endpoint | Protected | Description |
|--------|----------|-----------|-------------|
| GET | `/api/purchases` | Yes | Get all purchases |
| POST | `/api/purchases` | Yes | Create purchase |
| PUT | `/api/purchases/:id` | Yes | Update purchase |
| DELETE | `/api/purchases/:id` | Yes | Delete purchase |

### Spare Parts
| Method | Endpoint | Protected | Description |
|--------|----------|-----------|-------------|
| GET | `/api/spare-parts` | Yes | Get all spare parts |
| POST | `/api/spare-parts` | Yes | Create spare part |
| PUT | `/api/spare-parts/:id` | Yes | Update spare part |
| DELETE | `/api/spare-parts/:id` | Yes | Delete spare part |

### Bills
| Method | Endpoint | Protected | Description |
|--------|----------|-----------|-------------|
| GET | `/api/bills` | Yes | Get all bills |
| POST | `/api/bills` | Yes | Create bill |
| PUT | `/api/bills/:id` | Yes | Update bill |
| DELETE | `/api/bills/:id` | Yes | Delete bill |

### Authentication (Not Protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get current user |

---

## Usage Guide

### 1. Login/Registration
- **First Time**: Click "Sign up" and create account with email and password
- **Returning Users**: Login with credentials
- **Session**: Token is stored in browser, session persists until logout

### 2. Tractor Management
- **View**: Dashboard shows all tractors and their quantities
- **Add**: Click "Add Tractor" to add new model
- **Edit**: Click "Edit" button on any tractor to modify details
- **Delete**: Click "Delete" to remove tractor from inventory
- **Fields**: Model, Manufacturer, Price, Specifications, Quantity

### 3. Sales Module
- **Record Sale**: Select tractor, enter quantity, price per unit, customer name
- **Auto Inventory**: Tractor quantity automatically decreases
- **Payment Status**: Mark as pending or completed
- **Edit/Delete**: Modify or remove sales records
- **Impact**: Sales history tracks all customer transactions

### 4. Purchase Module
- **Record Purchase**: Select tractor, enter quantity, cost per unit, supplier name
- **Auto Inventory**: Tractor quantity automatically increases
- **Payment Tracking**: Track payment status with suppliers
- **Edit/Delete**: Modify or remove purchase records
- **Impact**: Replenishes inventory from suppliers

### 5. Spare Parts Management
- **Inventory Tracking**: Monitor spare parts stock levels
- **Categorization**: Organize by category (Filters, Ignition, Cooling, Tires, etc.)
- **Supplier Info**: Track supplier for each part
- **Pricing**: Manage cost and sell prices
- **Operations**: Full CRUD with edit functionality

### 6. Billing System
- **Auto Bill Numbers**: Bills are numbered automatically
- **Bill Types**: Create bills for sales, purchases, or spare parts
- **Payment Tracking**: Track payment status
- **Notes**: Add notes for each bill
- **Reports**: All bills stored for reporting

---

## Seeding Sample Data

### Run Seed Script
```bash
cd server
npm run seed
```

### What Gets Seeded
- **4 Tractors** with models, specifications, and prices
- **3 Sales** transactions with customer information
- **3 Purchases** from different suppliers
- **5 Spare Parts** with categories and pricing
- **3 Bills** for various transaction types
- **1 Test User** (demo@showroom.com / demo123)

### Sample Tractors
1. John Deere 5310 - $45,000
2. Massey Ferguson MF 241 - $35,000
3. Swaraj 735 FE - $28,000
4. Sonalika DI 745 III - $31,000

### Sample Spare Parts
- Engine Oil Filter - $250
- Air Filter - $180
- Spark Plug - $150
- Radiator Cap - $320
- Tire (18.4 x 34) - $5,500

---

## Development

### npm Scripts

**Backend**
```bash
npm start          # Start production server
npm run dev        # Start with nodemon (development)
npm run seed       # Seed database with sample data
```

**Frontend**
```bash
npm run dev        # Start Vite dev server
npm run build      # Build for production
npm run preview    # Preview production build
```

### Environment Variables

**Backend (.env)**
```
MONGODB_URI=mongodb://localhost:27017/mern_showroom
PORT=5000
JWT_SECRET=my-super-secret-key-change-in-production
SKIP_DB=false
```

**Frontend (.env)**
```
VITE_API_BASE=http://localhost:5000
```

### Key Features by Module

#### Frontend Features
- Responsive sidebar navigation
- Protected route system
- Form state management
- Real-time data synchronization
- Edit mode with visual feedback
- Logout functionality
- LocalStorage token persistence

#### Backend Features
- JWT middleware for route protection
- Auto-incrementing bill numbers
- Inventory sync on transactions
- RESTful API design
- Error handling middleware
- CORS enabled
- MongoDB connection management

---

## Troubleshooting

### Port Already in Use
- Frontend on 5175: Stop other processes or change port in vite.config.js
- Backend on 5000: Stop other Node processes or change PORT in .env

### MongoDB Connection Failed
- Ensure MongoDB is running: `mongod`
- Check MONGODB_URI in .env file
- Verify MongoDB is accessible on localhost:27017

### Token Expired
- Clear browser localStorage and login again
- Token persists for current session only

### Changes Not Reflected
- Backend: Save file (nodemon auto-restarts)
- Frontend: Save file (Vite hot-reloads)
- Check browser console for errors

---

## Best Practices

1. **Always backup data** before running seed script
2. **Change JWT_SECRET** in production environments
3. **Use strong passwords** for user accounts
4. **Regular database backups** for production use
5. **Monitor inventory levels** regularly
6. **Validate all inputs** before submission
7. **Keep dependencies updated** for security

---

## Future Enhancements

- [ ] Advanced reporting and analytics
- [ ] PDF bill generation
- [ ] Email notifications
- [ ] Multi-user permissions and roles
- [ ] Dashboard charts and graphs
- [ ] Inventory alerts and notifications
- [ ] Mobile app version
- [ ] Payment gateway integration
- [ ] Audit trail and activity logs
- [ ] Bulk import/export functionality

---

## License

MIT License - Feel free to use and modify for your showroom management needs.

---

## Support

For issues or questions:
1. Check troubleshooting section
2. Review API documentation
3. Check browser console for errors
4. Verify environment configuration

---

**Last Updated**: February 2026
**Version**: 1.0.0
