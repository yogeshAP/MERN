require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/mern_showroom';

async function run() {
  try {
    await mongoose.connect(uri);
    console.log('Connected to', uri);
    const users = await User.find({}).select('email createdAt').lean();
    if (!users.length) {
      console.log('No users found in database.');
    } else {
      console.log('Users:');
      users.forEach(u => console.log(`- ${u.email} (createdAt: ${u.createdAt})`));
    }
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Error connecting or querying users:', err.message);
    process.exit(1);
  }
}

run();
