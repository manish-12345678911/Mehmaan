const mongoose = require('mongoose');
const Listing = require('../Models/init.js');
const data = require('./data.js');

const MONGO_URL = 'mongodb://127.0.0.1:27017/Mehmaan';

const insertdata = async () => {
  await Listing.deleteMany({});
  const initData = data.map((obj) => ({ ...obj, owner: "69c834d1887d59427125f829" }));
  await Listing.insertMany(initData);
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