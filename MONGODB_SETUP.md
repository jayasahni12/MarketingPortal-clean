# MongoDB Setup Guide for Marketing E-Portal

This guide will help you set up MongoDB for the Marketing E-Portal application.

## Quick Decision Guide

- **New to MongoDB?** → Use **MongoDB Atlas** (Option 2) - It's free and cloud-based
- **Want local control?** → Use **Local MongoDB** (Option 1)
- **Already have MongoDB?** → Skip to "Configure Connection String" section

---

## Option 1: Local MongoDB Installation

### Linux (Fedora - Your System)

```bash
# Install MongoDB
sudo dnf install mongodb mongodb-server

# Start MongoDB service
sudo systemctl start mongod
sudo systemctl enable mongod  # Start on boot

# Check if running
sudo systemctl status mongod

# Test connection
mongosh
# In mongosh, type: show dbs
```

**Connection String for .env:**
```
MONGODB_URI=mongodb://localhost:27017/marketing_eportal
```

### Linux (Ubuntu/Debian)

```bash
# Import MongoDB GPG key
wget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -

# Add repository
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list

# Install
sudo apt-get update
sudo apt-get install -y mongodb-org

# Start service
sudo systemctl start mongod
sudo systemctl enable mongod
```

### macOS

```bash
# Install via Homebrew
brew tap mongodb/brew
brew install mongodb-community

# Start service
brew services start mongodb-community

# Stop service (if needed)
brew services stop mongodb-community
```

### Windows

1. Download from: https://www.mongodb.com/try/download/community
2. Run the installer (.msi file)
3. Choose "Complete" installation
4. Install as Windows Service (recommended)
5. MongoDB will start automatically

---

## Option 2: MongoDB Atlas (Cloud - Recommended)

### Step 1: Create Account
1. Visit: https://www.mongodb.com/cloud/atlas/register
2. Sign up with email or Google account

### Step 2: Create Free Cluster
1. Click **"Build a Database"**
2. Select **FREE** tier (M0 Sandbox)
3. Choose cloud provider (AWS, Google Cloud, or Azure)
4. Select region closest to you
5. Name your cluster (or use default)
6. Click **"Create Cluster"** (takes 3-5 minutes)

### Step 3: Create Database User
1. Go to **"Database Access"** (left sidebar)
2. Click **"Add New Database User"**
3. Choose **"Password"** authentication
4. Enter:
   - **Username**: (e.g., `admin` or `marketing_user`)
   - **Password**: (create a strong password - save it!)
5. Set privileges: **"Atlas admin"** or **"Read and write to any database"**
6. Click **"Add User"**

### Step 4: Configure Network Access
1. Go to **"Network Access"** (left sidebar)
2. Click **"Add IP Address"**
3. For development: Click **"Allow Access from Anywhere"** (0.0.0.0/0)
   - ⚠️ For production, add only your server IPs
4. Click **"Confirm"**

### Step 5: Get Connection String
1. Go to **"Database"** (left sidebar)
2. Click **"Connect"** button on your cluster
3. Choose **"Connect your application"**
4. Select driver: **Node.js**, version: **5.5 or later**
5. Copy the connection string

### Step 6: Format Connection String
Your connection string will look like:
```
mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

**Replace:**
- `<username>` → Your database username (from Step 3)
- `<password>` → Your database password (from Step 3)
- Add database name: `/marketing_eportal` before the `?`

**Final format:**
```
mongodb+srv://myuser:mypassword@cluster0.xxxxx.mongodb.net/marketing_eportal?retryWrites=true&w=majority
```

---

## Configure Connection String

### Create .env File

1. Navigate to `backend` directory:
   ```bash
   cd backend
   ```

2. Create `.env` file:
   ```bash
   touch .env
   # OR on Windows: type nul > .env
   ```

3. Add your MongoDB connection string:

   **For Local MongoDB:**
   ```env
   MONGODB_URI=mongodb://localhost:27017/marketing_eportal
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   PORT=5000
   ```

   **For MongoDB Atlas:**
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/marketing_eportal?retryWrites=true&w=majority
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   PORT=5000
   ```

   ⚠️ **Important**: Replace `username` and `password` with your actual Atlas credentials!

---

## Verify Installation

### Test Local MongoDB

```bash
# Check if MongoDB is running
sudo systemctl status mongod  # Linux
brew services list            # macOS

# Connect to MongoDB shell
mongosh

# In mongosh, run:
show dbs
use marketing_eportal
show collections
exit
```

### Test MongoDB Atlas

1. Go to Atlas dashboard
2. Click **"Database"** → **"Browse Collections"**
3. You should see your cluster (may be empty initially)

### Test from Application

```bash
cd backend
npm start
```

Look for this message:
```
MongoDB Connected
Server running on port 5000
```

If you see an error, check:
- MongoDB service is running (local)
- Connection string is correct
- Network access is configured (Atlas)
- Username/password are correct (Atlas)

---

## Common Issues & Solutions

### Issue: "MongoServerError: Authentication failed"
**Solution:**
- Check username and password in connection string
- Verify database user exists in Atlas
- Make sure password doesn't contain special characters (or URL-encode them)

### Issue: "MongoNetworkError: connect ECONNREFUSED"
**Solution:**
- MongoDB service not running: `sudo systemctl start mongod`
- Wrong port: Check if MongoDB is on port 27017
- Firewall blocking: Check firewall settings

### Issue: "MongoNetworkError: IP not whitelisted" (Atlas)
**Solution:**
- Go to Atlas → Network Access
- Add your current IP address or 0.0.0.0/0 for development

### Issue: "Cannot find module 'mongoose'"
**Solution:**
```bash
cd backend
npm install
```

---

## Useful MongoDB Commands

### MongoDB Shell (mongosh)

```javascript
// Show all databases
show dbs

// Switch to database
use marketing_eportal

// Show collections (tables)
show collections

// View all users
db.users.find().pretty()

// View all ads
db.ads.find().pretty()

// Count documents
db.users.countDocuments()
db.ads.countDocuments()

// Clear all data (⚠️ careful!)
db.users.deleteMany({})
db.ads.deleteMany({})
```

---

## Next Steps

After MongoDB is set up:

1. ✅ MongoDB is running/configured
2. ✅ `.env` file created with connection string
3. ✅ Start backend: `cd backend && npm start`
4. ✅ Start frontend: `cd frontend && npm start`
5. ✅ Create your first account at http://localhost:3000

---

## Need Help?

- **MongoDB Documentation**: https://docs.mongodb.com/
- **MongoDB Atlas Docs**: https://docs.atlas.mongodb.com/
- **Mongoose Docs**: https://mongoosejs.com/docs/



