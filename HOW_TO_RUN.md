# How to Run the Complete Tractor Showroom Management System

## 📋 Prerequisites

Before running the application, ensure you have:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **MongoDB** (v5.0 or higher) OR **Docker** for containerized MongoDB
- **Git** (optional, for version control)

### Verify Installation
```bash
node --version    # Should show v16.x.x or higher
npm --version     # Should show 8.x.x or higher
```

---

## 🚀 Step-by-Step Installation & Running

### Step 1: Extract/Navigate to Project Directory

Open PowerShell and navigate to the MERN project:

```powershell
cd C:\MERN
```

---

### Step 2: Install Backend Dependencies

```powershell
cd server
npm install
```

Expected output:
```
added XXX packages in X.XXs
```

---

### Step 3: Install Frontend Dependencies

Open a **new PowerShell terminal**:

```powershell
cd C:\MERN\client
npm install
```

Expected output:
```
added XXX packages in X.XXs
```

---

### Step 4: Configure Environment Variables

In the `server` folder, create a `.env` file:

```powershell
cd C:\MERN\server
New-Item -Path ".env" -ItemType File
```

Add the following content to `.env`:

```env
MONGODB_URI=mongodb://localhost:27017/mern_showroom
PORT=5000
JWT_SECRET=my-super-secret-key-change-in-production
SKIP_DB=false
```

**For development without MongoDB**, use:
```env
SKIP_DB=true
```

---

### Step 5: Start MongoDB

#### Option A: Local MongoDB Installation
```powershell
# Windows Command Prompt or PowerShell
mongod
```

Keep this terminal open.

#### Option B: Docker (If Installed)
```powershell
docker run -d -p 27017:27017 --name mern_mongo mongo:latest
```

#### Option C: MongoDB Atlas (Cloud)
Update `.env` with your MongoDB Atlas connection string:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/mern_showroom
```

---

### Step 6: Start Backend Server

Open a **new terminal** and run:

```powershell
cd C:\MERN\server
npm run dev
```

Expected output:
```
Server running on http://localhost:5000
MongoDB connected to mongodb://localhost:27017/mern_showroom
```

✅ **Backend is now running on port 5000**

---

### Step 7: Start Frontend Development Server

Open **another new terminal**:

```powershell
cd C:\MERN\client
npm run dev
```

Expected output:
```
VITE v7.3.1  ready in XXX ms

  ➜  Local:   http://localhost:5175/
  ➜  Network: use --host to expose
```

✅ **Frontend is now running on port 5175**

---

### Step 8: Seed Sample Data (Optional but Recommended)

To populate the database with sample tractors, sales, purchases, etc., open **another terminal**:

```powershell
cd C:\MERN\server
npm run seed
```

Expected output:
```
Connected to MongoDB
Cleared existing data
Created 4 sample tractors
Created 3 sample sales
Created 3 sample purchases
Created 5 sample spare parts
Created 3 sample bills
Created test user: demo@showroom.com / demo123

✅ Database seeding completed successfully!
```

---

## 🌐 Access the Application

1. **Open your browser** and go to:
   ```
   http://localhost:5175
   ```

2. **Login with test credentials** (if seeded):
   ```
   Email: demo@showroom.com
   Password: demo123
   ```

3. **Or create a new account**:
   - Click "Sign up"
   - Enter email and password
   - Click "Sign up"

---

## 📊 Terminal Setup Overview

You'll need **3-4 open terminals**:

| Terminal | Purpose | Command | Port |
|----------|---------|---------|------|
| Terminal 1 | MongoDB | `mongod` | 27017 |
| Terminal 2 | Backend Server | `cd C:\MERN\server && npm run dev` | 5000 |
| Terminal 3 | Frontend Server | `cd C:\MERN\client && npm run dev` | 5175 |
| Terminal 4 (Optional) | Seed Data | `cd C:\MERN\server && npm run seed` | - |

---

## 📖 Usage After Starting

### Navigation
- **Dashboard**: Main page showing overview
- **Tractors**: Manage tractor inventory
- **Sales**: Record customer sales
- **Purchases**: Record supplier purchases
- **Spare Parts**: Manage spare parts inventory
- **Bills**: Generate and manage bills
- **Logout**: Click logout button in sidebar

### Main Features

#### Add Records
1. Go to desired module (e.g., "Tractors")
2. Click "Add [Item]" button
3. Fill in the form
4. Click submit button

#### Edit Records
1. Find the record in the table
2. Click "Edit" button
3. Modify the details
4. Click "Update [Item]" button

#### Delete Records
1. Find the record
2. Click "Delete" button
3. Record is removed

---

## 🛑 Stopping the Application

To stop each component:

### Stop Frontend (Terminal with `npm run dev` for client)
```
Press Ctrl + C
```

### Stop Backend (Terminal with `npm run dev` for server)
```
Press Ctrl + C
```

### Stop MongoDB (Terminal with `mongod`)
```
Press Ctrl + C
```

---

## 🔧 npm Commands Reference

### Backend Commands
```bash
cd server

npm start           # Run in production mode
npm run dev         # Run with nodemon (development)
npm run seed        # Seed database with sample data
npm install         # Install dependencies
```

### Frontend Commands
```bash
cd client

npm run dev         # Start development server
npm run build       # Build for production
npm run preview     # Preview production build
npm install         # Install dependencies
```

---

## 🌲 Project Directory Structure

```
C:\MERN\
├── server/
│   ├── models/          # Database models
│   ├── routes/          # API endpoints
│   ├── middleware/      # Auth middleware
│   ├── scripts/
│   │   └── seed.js      # Seeding script
│   ├── .env             # Environment variables
│   ├── index.js         # Server entry point
│   └── package.json
├── client/
│   ├── src/
│   │   ├── pages/       # React pages
│   │   ├── components/  # React components
│   │   ├── context/     # Auth context
│   │   ├── api.js       # API helper
│   │   ├── main.jsx     # Entry point
│   │   └── App.jsx      # Main app
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── docker-compose.yml   # Docker configuration
├── README.md
└── SHOWROOM_README.md   # Documentation
```

---

## ✅ Verification Checklist

After everything is running, verify:

- [ ] MongoDB is running (check terminal)
- [ ] Backend server is running on http://localhost:5000
- [ ] Frontend is running on http://localhost:5175
- [ ] Browser opens without errors
- [ ] Can access login page
- [ ] Can create new account or login with demo credentials
- [ ] Dashboard loads successfully
- [ ] Can navigate to different modules

---

## 🐛 Troubleshooting

### Port Already in Use

**Issue**: `Error: Port 5000 is already in use`

**Solution**:
```powershell
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with actual number)
taskkill /PID <PID> /F
```

### MongoDB Connection Failed

**Issue**: `MongoError: connect ECONNREFUSED 127.0.0.1:27017`

**Solution**:
- Ensure MongoDB is running: `mongod`
- Or use `SKIP_DB=true` in .env for testing without DB

### Dependencies Installation Error

**Solution**:
```powershell
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json

# Reinstall
npm install
```

### Frontend Not Loading

**Issue**: Blank page or error 404

**Solution**:
- Check vite server is running
- Hard refresh: `Ctrl + Shift + R`
- Check browser console for errors: `F12`

### Token/Auth Issues

**Solution**:
- Clear browser localStorage: `F12 > Application > localStorage > Clear All`
- Logout and login again

---

## 🚀 Quick Start Command Sequence

For those who want to just copy-paste:

### Terminal 1 (Backend)
```powershell
cd C:\MERN\server
npm install
npm run dev
```

### Terminal 2 (Frontend) - After Backend starts
```powershell
cd C:\MERN\client
npm install
npm run dev
```

### Terminal 3 (Optional - Seed Data)
```powershell
cd C:\MERN\server
npm run seed
```

Then open: **http://localhost:5175**

---

## 📝 Important Notes

1. **Development Mode**: The application runs in development mode with:
   - Hot Module Replacement (HMR) on frontend
   - Auto-restart on backend (nodemon)
   - Auto-reloading database

2. **Keep Terminals Open**: All server terminals must remain open while using the app

3. **Default Test Account** (after seeding):
   - Email: `demo@showroom.com`
   - Password: `demo123`

4. **Change JWT_SECRET** in production environments

5. **Database**: Uses MongoDB locally by default. Can switch to MongoDB Atlas for cloud deployment

---

## 🎯 Next Steps

After starting the application:

1. **Seed Sample Data**: Run `npm run seed` in server folder
2. **Login or Signup**: Create account or use demo credentials
3. **Explore Modules**: Try each feature (Tractors, Sales, Purchases, etc.)
4. **Test CRUD Operations**: Create, read, update, delete records
5. **Check Browser Console**: `F12` to see any errors

---

## 📞 Support

- Check the browser console for errors: `F12`
- Check terminal outputs for backend errors
- Review `.env` configuration
- Refer to SHOWROOM_README.md for detailed documentation

---

**You're all set! Enjoy managing your tractor showroom! 🚜**
