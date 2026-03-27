/**
 * Test MongoDB Connection
 * Run: node test-mongo.js
 */

require('dotenv').config();
const mongoose = require('mongoose');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/studymind';

async function testConnection() {
  console.log('🔍 Testing MongoDB connection...');
  console.log(`📍 URI: ${MONGO_URI}`);
  
  try {
    await mongoose.connect(MONGO_URI, {
      serverSelectionTimeoutMS: 5000, // 5 second timeout
      socketTimeoutMS: 45000,         // 45 second timeout
    });
    
    console.log('✅ MongoDB connected successfully!');
    
    // Test basic operations
    const db = mongoose.connection.db;
    const collections = await db.listCollections().toArray();
    console.log(`📋 Found ${collections.length} collections`);
    
    // Test write operation
    const testCollection = db.collection('test_connection');
    await testCollection.insertOne({ test: 'connection', timestamp: new Date() });
    console.log('✅ Test write operation successful');
    
    // Clean up
    await testCollection.deleteMany({ test: 'connection' });
    console.log('🧹 Test data cleaned up');
    
  } catch (err) {
    console.error('❌ MongoDB connection failed:');
    console.error(`   Error: ${err.message}`);
    
    if (err.name === 'MongoServerSelectionError') {
      console.log('\n🔧 Troubleshooting steps:');
      console.log('   1. Make sure MongoDB is installed and running');
      console.log('   2. Run: net start MongoDB (as Administrator)');
      console.log('   3. Create data directory: mkdir C:\\data\\db');
      console.log('   4. Check if port 27017 is available');
    }
    
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

testConnection();