const mongoose = require('mongoose');
const Contact = require('./models/Contact');
// Load env vars if you use dotenv
require('dotenv').config();

// Or import your db connection if you prefer, but stand-alone is often easier for a quick check.
// We'll try to use the existing DB config if possible, or fall back to a likely default.
// If you are using config/default.json, we might need 'config' package.
// Let's assume you have a MONGO_URI in .env or we can just try to connect to localhost if that's what you use.

// Simple connection string - update this if your URI is different!
const db = process.env.MONGO_URI || 'mongodb://localhost:27017/marketing-portal';

const checkContacts = async () => {
  try {
    await mongoose.connect(db);
    console.log('MongoDB Connected...');

    const contacts = await Contact.find().sort({ date: -1 });
    
    console.log('\n--- CONTACT MESSAGES ---');
    if (contacts.length === 0) {
      console.log('No messages found.');
    } else {
      contacts.forEach(c => {
        console.log(`\nName: ${c.name}`);
        console.log(`Email: ${c.email}`);
        console.log(`Message: ${c.message}`);
        console.log(`Date: ${c.createdAt}`);
        console.log('------------------------');
      });
    }

    mongoose.connection.close();
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
};

checkContacts();
