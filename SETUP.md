# Quick Setup Guide

## Prerequisites
- Node.js (v14+) installed
- MongoDB running locally or MongoDB Atlas account

## MongoDB Setup

You have two options for setting up MongoDB:

### Option 1: Local MongoDB Installation

#### For Linux (Fedora/Ubuntu/Debian):

1. **Install MongoDB Community Edition:**

   **Fedora:**
   ```bash
   sudo dnf install mongodb mongodb-server
   ```

   **Ubuntu/Debian:**
   ```bash
   # Import MongoDB public GPG key
   wget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -
   
   # Add MongoDB repository
   echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list
   
   # Update and install
   sudo apt-get update
   sudo apt-get install -y mongodb-org
   ```

2. **Start MongoDB service:**
   ```bash
   # Fedora/RHEL
   sudo systemctl start mongod
   sudo systemctl enable mongod
   
   # Ubuntu/Debian
   sudo systemctl start mongod
   sudo systemctl enable mongod
   ```

3. **Verify MongoDB is running:**
   ```bash
   sudo systemctl status mongod
   # OR
   mongosh --eval "db.version()"
   ```

4. **Connection String:**
   Use this in your `.env` file:
   ```
   MONGODB_URI=mongodb://localhost:27017/marketing_eportal
   ```

#### For macOS:

1. **Install using Homebrew:**
   ```bash
   brew tap mongodb/brew
   brew install mongodb-community
   ```

2. **Start MongoDB:**
   ```bash
   brew services start mongodb-community
   ```

3. **Connection String:**
   ```
   MONGODB_URI=mongodb://localhost:27017/marketing_eportal
   ```

#### For Windows:

1. **Download MongoDB:**
   - Visit: https://www.mongodb.com/try/download/community
   - Download the Windows installer (.msi)
   - Run the installer and follow the setup wizard

2. **Start MongoDB:**
   - MongoDB should start as a Windows service automatically
   - Or use: `net start MongoDB` in Command Prompt (as Administrator)

3. **Connection String:**
   ```
   MONGODB_URI=mongodb://localhost:27017/marketing_eportal
   ```

### Option 2: MongoDB Atlas (Cloud - Recommended for Beginners)

MongoDB Atlas is a free cloud-hosted MongoDB service. Perfect if you don't want to install MongoDB locally.

1. **Create a MongoDB Atlas Account:**
   - Go to: https://www.mongodb.com/cloud/atlas/register
   - Sign up for a free account

2. **Create a Cluster:**
   - After logging in, click "Build a Database"
   - Choose the FREE tier (M0 Sandbox)
   - Select a cloud provider and region (choose closest to you)
   - Click "Create Cluster" (takes 3-5 minutes)

3. **Create Database User:**
   - Go to "Database Access" in the left sidebar
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Enter username and password (save these!)
   - Set privileges to "Atlas admin" or "Read and write to any database"
   - Click "Add User"

4. **Configure Network Access:**
   - Go to "Network Access" in the left sidebar
   - Click "Add IP Address"
   - For development, click "Allow Access from Anywhere" (0.0.0.0/0)
   - Click "Confirm"

5. **Get Connection String:**
   - Go to "Database" in the left sidebar
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string (looks like: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`)

6. **Update Connection String:**
   - Replace `<password>` with your database user password
   - Replace `<dbname>` with `marketing_eportal` or add it to the connection string
   - Example:
     ```
     MONGODB_URI=mongodb+srv://myuser:mypassword@cluster0.xxxxx.mongodb.net/marketing_eportal?retryWrites=true&w=majority
     ```

### Verify MongoDB Connection

After setting up MongoDB, test the connection:

```bash
# For local MongoDB
mongosh
# Then type: show dbs

# Or test from Node.js
cd backend
node -e "const mongoose = require('mongoose'); mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/marketing_eportal').then(() => console.log('Connected!')).catch(err => console.error(err));"
```

## Step-by-Step Setup

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (create manually if needed)
# Add these variables:
# MONGODB_URI=mongodb://localhost:27017/marketing_eportal
# JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
# PORT=5000

# Start the server
npm start
# OR for development with auto-reload:
npm run dev
```

### 2. Frontend Setup

```bash
# Navigate to frontend directory (in a new terminal)
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```

### 3. Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

### 4. Create Your First Account

1. Go to http://localhost:3000
2. Click "Register here"
3. Fill in the form
4. Select "Admin" as account type to access admin features
5. Click "Register"

### 5. Start Using

- **As Admin**: You can create and manage marketing campaigns
- **As User**: You can view personalized marketing campaigns

## Troubleshooting

### MongoDB Connection Issues

**Local MongoDB:**
- Make sure MongoDB service is running:
  ```bash
  # Check status
  sudo systemctl status mongod  # Linux
  brew services list            # macOS
  ```
- Start MongoDB if not running:
  ```bash
  sudo systemctl start mongod   # Linux
  brew services start mongodb-community  # macOS
  ```
- Verify MongoDB is listening on port 27017:
  ```bash
  netstat -an | grep 27017
  # OR
  lsof -i :27017
  ```

**MongoDB Atlas:**
- Verify your IP address is whitelisted in Network Access
- Check your username and password are correct
- Ensure the connection string includes the database name
- Check if your cluster is running (should show "Active" status)

**General:**
- Check your connection string in `.env` file matches your setup
- For Atlas, make sure you replaced `<password>` and `<dbname>` in the connection string
- Check firewall settings if using local MongoDB

### Port Already in Use
- Change PORT in backend `.env` file
- Update frontend API calls if needed

### CORS Issues
- Backend already has CORS enabled
- Make sure backend is running before frontend

## Environment Variables

Create a `.env` file in the `backend` directory:

```
MONGODB_URI=mongodb://localhost:27017/marketing_eportal
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
PORT=5000
```

**Important**: Change the JWT_SECRET to a strong random string in production!

