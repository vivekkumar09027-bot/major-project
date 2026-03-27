# MongoDB Setup Guide for Windows

This guide will help you install and configure MongoDB locally on your Windows machine.

## Option 1: Install MongoDB Community Edition (Recommended)

### Step 1: Download MongoDB
1. Go to https://www.mongodb.com/try/download/community
2. Select:
   - Version: Latest (e.g., 7.0.x)
   - Platform: Windows x64
   - Package: MSI
3. Click "Download"

### Step 2: Install MongoDB
1. Run the downloaded MSI installer
2. Follow the installation wizard
3. **Important**: Choose "Complete" setup type
4. **Important**: Check "Install MongoDB as a Service" during installation
5. Note the installation directory (default: `C:\Program Files\MongoDB\Server\<version>\`)

### Step 3: Start MongoDB Service
Open Command Prompt as Administrator and run:
```cmd
net start MongoDB
```

### Step 4: Verify Installation
```cmd
mongosh
```
If successful, you should see the MongoDB shell prompt.

### Step 5: Create Database Directory
MongoDB needs a data directory. Create it:
```cmd
mkdir C:\data\db
```

## Option 2: Quick Setup with MongoDB Compass (GUI)

### Step 1: Download MongoDB Compass
1. Go to https://www.mongodb.com/try/download/compass
2. Download and install MongoDB Compass
3. Compass includes MongoDB server

### Step 2: Start MongoDB from Compass
1. Open MongoDB Compass
2. Click "Connect" without entering any connection string
3. Compass will automatically start a local MongoDB instance

## Option 3: Using Docker (Alternative)

If you have Docker installed:
```cmd
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

## Configuration

### Update Environment Variables
Add MongoDB to your PATH:
1. Open System Properties → Advanced → Environment Variables
2. Add to PATH: `C:\Program Files\MongoDB\Server\<version>\bin`

### Update .env File
Make sure your `.env` file has the correct MongoDB URI:
```
MONGO_URI=mongodb://localhost:27017/studymind
```

## Test MongoDB Connection

### Method 1: Using MongoDB Shell
```cmd
mongosh
> use studymind
> db.test.insertOne({test: "connection"})
> db.test.find()
```

### Method 2: Using Node.js
Create a test file `test-mongo.js`:
```javascript
const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/studymind')
  .then(() => console.log('✅ MongoDB connected successfully!'))
  .catch(err => console.error('❌ MongoDB connection failed:', err.message))
  .finally(() => mongoose.disconnect());
```

Run it:
```cmd
node test-mongo.js
```

## Troubleshooting

### Common Issues:

1. **Port 27017 already in use**:
   ```cmd
   netstat -ano | findstr :27017
   taskkill /PID <PID> /F
   ```

2. **Permission denied**:
   - Run Command Prompt as Administrator
   - Check MongoDB service permissions

3. **Service won't start**:
   ```cmd
   sc query MongoDB
   sc start MongoDB
   ```

4. **Data directory not found**:
   ```cmd
   mkdir C:\data\db
   ```

### MongoDB Service Commands
```cmd
# Start MongoDB service
net start MongoDB

# Stop MongoDB service
net stop MongoDB

# Restart MongoDB service
net stop MongoDB && net start MongoDB

# Check service status
sc query MongoDB
```

## Next Steps

Once MongoDB is running:
1. Restart your Node.js server: `npm start`
2. Run the seed script: `npm run seed`
3. Visit http://localhost:5000 to see your application with real database functionality

## MongoDB Atlas (Cloud Alternative)

If local setup fails, you can use MongoDB Atlas (free cloud database):
1. Sign up at https://www.mongodb.com/atlas
2. Create a free cluster
3. Get connection string from Atlas dashboard
4. Update your `.env` file with the Atlas connection string

For more help, see: https://docs.mongodb.com/manual/tutorial/install-mongodb-on-windows/