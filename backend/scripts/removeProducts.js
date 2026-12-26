
const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("../models/Product");

const productsToRemove = [
  "Skincare Essentials",
  "Fresh Grocery Pack",
  "Casual Cotton T-Shirt",
  "Wireless Headphones"
];

async function removeProducts() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB!");

    const result = await Product.deleteMany({
      name: { $in: productsToRemove }
    });

    console.log(`${result.deletedCount} products deleted.`);

    const remaining = await Product.find({
      name: { $in: productsToRemove }
    });

    console.log("Remaining matching products:", remaining.length);
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

removeProducts();
