const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
  .then(() => {
    console.log("connected to DB");
    initDB(); // Run initialization after connection is successful
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  await Listing.deleteMany({});
  
  // Ensure the owner ID is a valid 24-character hex string
  initData.data = initData.data.map((obj) => ({ 
    ...obj, 
    owner: '697f62b5ccc356c413985898', 
  }));

  await Listing.insertMany(initData.data);
  console.log("data was initialized");
};
