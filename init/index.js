const mongoose = require('mongoose');
const Listing = require('../Models/init.js');
const data = require('./data.js');

const MONGO_URL = 'mongodb://127.0.0.1:27017/Mehmaan';

const insertdata = async () => {
  await Listing.deleteMany({});
  await Listing.insertMany(data);
  console.log('data was initialized');
};

async function main() {
  await mongoose.connect(MONGO_URL);
  console.log('Connected to MongoDB');
}

main()
  .then(() => insertdata())
  .then(() => console.log('Seed complete'))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });