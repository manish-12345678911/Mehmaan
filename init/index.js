const mongoose = require('mongoose');
const Listing = require('../Models/init.js');
const data = require('./data.js');

const MONGO_URL = 'mongodb://127.0.0.1:27017/Mehmaan';

const insertdata = async () => {
  await Listing.deleteMany({});
  let initData = data.map((obj) => ({ ...obj, owner: "69c834d1887d59427125f829" }));
  
  // Generate 100 more random listings
  const extraListings = [];
  for (let i = 0; i < 100; i++) {
    const randomListing = initData[Math.floor(Math.random() * initData.length)];
    extraListings.push({
      ...randomListing,
      title: `${randomListing.title} ${i + 1}`,
      price: randomListing.price + Math.floor(Math.random() * 500)
    });
  }
  
  initData = initData.concat(extraListings);
  
  await Listing.insertMany(initData);
  console.log(`data was initialized with ${initData.length} listings`);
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