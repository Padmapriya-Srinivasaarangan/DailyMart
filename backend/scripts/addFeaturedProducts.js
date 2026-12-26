
const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("../models/Product");

const featuredProducts = [
  // ELECTRONICS - 9 new products
  {
    name: "Smart Watch",
    description: "Modern smartwatch with everyday fitness and notification features.",
    price: 2499,
    category: "Electronics",
    image: "https://placehold.co/500x400?text=Smart+Watch",
    stock: 20
  },
  {
    name: "Bluetooth Speaker",
    description: "Portable speaker for enjoying music anywhere.",
    price: 1299,
    category: "Electronics",
    image: "https://placehold.co/500x400?text=Bluetooth+Speaker",
    stock: 20
  },
  {
    name: "Wireless Mouse",
    description: "Comfortable wireless mouse for work and everyday use.",
    price: 499,
    category: "Electronics",
    image: "https://placehold.co/500x400?text=Wireless+Mouse",
    stock: 20
  },
  {
    name: "Mechanical Keyboard",
    description: "Responsive keyboard designed for comfortable typing.",
    price: 1899,
    category: "Electronics",
    image: "https://placehold.co/500x400?text=Keyboard",
    stock: 20
  },
  {
    name: "USB-C Charger",
    description: "Compact fast-charging adapter for compatible devices.",
    price: 899,
    category: "Electronics",
    image: "https://placehold.co/500x400?text=USB+C+Charger",
    stock: 20
  },
  {
    name: "Power Bank",
    description: "Portable power bank for charging devices on the go.",
    price: 1499,
    category: "Electronics",
    image: "https://placehold.co/500x400?text=Power+Bank",
    stock: 20
  },
  {
    name: "Laptop Stand",
    description: "Adjustable stand for a comfortable laptop setup.",
    price: 999,
    category: "Electronics",
    image: "https://placehold.co/500x400?text=Laptop+Stand",
    stock: 20
  },
  {
    name: "HD Webcam",
    description: "HD webcam for online classes and video calls.",
    price: 1599,
    category: "Electronics",
    image: "https://placehold.co/500x400?text=HD+Webcam",
    stock: 20
  },
  {
    name: "Earphone Case",
    description: "Protective storage case for everyday earphone accessories.",
    price: 299,
    category: "Electronics",
    image: "https://placehold.co/500x400?text=Earphone+Case",
    stock: 20
  },

  // FASHION - 9 new products
  {
    name: "Denim Jeans",
    description: "Classic everyday denim jeans.",
    price: 1199,
    category: "Fashion",
    image: "https://placehold.co/500x400?text=Denim+Jeans",
    stock: 20
  },
  {
    name: "Casual Hoodie",
    description: "Comfortable hoodie for casual everyday wear.",
    price: 999,
    category: "Fashion",
    image: "https://placehold.co/500x400?text=Hoodie",
    stock: 20
  },
  {
    name: "Printed Kurti",
    description: "Elegant printed kurti for everyday occasions.",
    price: 899,
    category: "Fashion",
    image: "https://placehold.co/500x400?text=Printed+Kurti",
    stock: 20
  },
  {
    name: "Cotton Shirt",
    description: "Classic cotton shirt with a comfortable fit.",
    price: 799,
    category: "Fashion",
    image: "https://placehold.co/500x400?text=Cotton+Shirt",
    stock: 20
  },
  {
    name: "Casual Sneakers",
    description: "Everyday sneakers for casual outings.",
    price: 1499,
    category: "Fashion",
    image: "https://placehold.co/500x400?text=Sneakers",
    stock: 20
  },
  {
    name: "Travel Backpack",
    description: "Spacious backpack for college and travel.",
    price: 1099,
    category: "Fashion",
    image: "https://placehold.co/500x400?text=Backpack",
    stock: 20
  },
  {
    name: "Classic Wrist Watch",
    description: "Simple wristwatch with a timeless design.",
    price: 1299,
    category: "Fashion",
    image: "https://placehold.co/500x400?text=Wrist+Watch",
    stock: 20
  },
  {
    name: "Cotton Scarf",
    description: "Soft and lightweight scarf for everyday styling.",
    price: 349,
    category: "Fashion",
    image: "https://placehold.co/500x400?text=Cotton+Scarf",
    stock: 20
  },
  {
    name: "Sports Cap",
    description: "Lightweight cap for outdoor activities.",
    price: 399,
    category: "Fashion",
    image: "https://placehold.co/500x400?text=Sports+Cap",
    stock: 20
  },

  // GROCERIES - 9 new products
  {
    name: "Organic Rice",
    description: "Quality rice for everyday family meals.",
    price: 299,
    category: "Groceries",
    image: "https://placehold.co/500x400?text=Organic+Rice",
    stock: 20
  },
  {
    name: "Fresh Apples",
    description: "Fresh apples selected for everyday snacking.",
    price: 199,
    category: "Groceries",
    image: "https://placehold.co/500x400?text=Fresh+Apples",
    stock: 20
  },
  {
    name: "Mixed Dry Fruits",
    description: "A delicious assortment of mixed dry fruits.",
    price: 499,
    category: "Groceries",
    image: "https://placehold.co/500x400?text=Dry+Fruits",
    stock: 20
  },
  {
    name: "Breakfast Oats",
    description: "Easy-to-prepare oats for breakfast.",
    price: 179,
    category: "Groceries",
    image: "https://placehold.co/500x400?text=Breakfast+Oats",
    stock: 20
  },
  {
    name: "Whole Wheat Flour",
    description: "Everyday wheat flour for homemade meals.",
    price: 249,
    category: "Groceries",
    image: "https://placehold.co/500x400?text=Wheat+Flour",
    stock: 20
  },
  {
    name: "Cooking Oil",
    description: "Everyday cooking oil for your kitchen.",
    price: 189,
    category: "Groceries",
    image: "https://placehold.co/500x400?text=Cooking+Oil",
    stock: 20
  },
  {
    name: "Premium Tea",
    description: "Aromatic tea for your daily tea break.",
    price: 159,
    category: "Groceries",
    image: "https://placehold.co/500x400?text=Premium+Tea",
    stock: 20
  },
  {
    name: "Chocolate Cookies",
    description: "Crunchy cookies with delicious chocolate flavour.",
    price: 129,
    category: "Groceries",
    image: "https://placehold.co/500x400?text=Chocolate+Cookies",
    stock: 20
  },
  {
    name: "Mixed Breakfast Cereal",
    description: "A convenient cereal option for busy mornings.",
    price: 229,
    category: "Groceries",
    image: "https://placehold.co/500x400?text=Breakfast+Cereal",
    stock: 20
  },

  // BEAUTY - 9 new products
  {
    name: "Face Wash",
    description: "Gentle daily face cleanser.",
    price: 249,
    category: "Beauty",
    image: "https://placehold.co/500x400?text=Face+Wash",
    stock: 20
  },
  {
    name: "Moisturizing Lotion",
    description: "Daily moisturizing lotion for skin care.",
    price: 349,
    category: "Beauty",
    image: "https://placehold.co/500x400?text=Moisturizing+Lotion",
    stock: 20
  },
  {
    name: "Sunscreen SPF 50",
    description: "Daily sunscreen for sun protection.",
    price: 499,
    category: "Beauty",
    image: "https://placehold.co/500x400?text=Sunscreen",
    stock: 20
  },
  {
    name: "Lip Balm",
    description: "Everyday lip balm for soft lips.",
    price: 149,
    category: "Beauty",
    image: "https://placehold.co/500x400?text=Lip+Balm",
    stock: 20
  },
  {
    name: "Hair Shampoo",
    description: "Gentle shampoo for regular hair care.",
    price: 299,
    category: "Beauty",
    image: "https://placehold.co/500x400?text=Shampoo",
    stock: 20
  },
  {
    name: "Conditioner",
    description: "Hair conditioner for smooth and manageable hair.",
    price: 329,
    category: "Beauty",
    image: "https://placehold.co/500x400?text=Conditioner",
    stock: 20
  },
  {
    name: "Body Wash",
    description: "Refreshing body wash for everyday use.",
    price: 279,
    category: "Beauty",
    image: "https://placehold.co/500x400?text=Body+Wash",
    stock: 20
  },
  {
    name: "Hand Cream",
    description: "Moisturizing hand cream for daily care.",
    price: 199,
    category: "Beauty",
    image: "https://placehold.co/500x400?text=Hand+Cream",
    stock: 20
  },
  {
    name: "Makeup Brush Set",
    description: "A convenient set of makeup application brushes.",
    price: 599,
    category: "Beauty",
    image: "https://placehold.co/500x400?text=Makeup+Brushes",
    stock: 20
  }
];

async function addFeaturedProducts() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("Connected to MongoDB!");

    for (const product of featuredProducts) {
      const existing = await Product.findOne({
        name: product.name,
        category: product.category
      });

      if (existing) {
        console.log(`${product.name} already exists. Skipping.`);
        continue;
      }

      await Product.create(product);
      console.log(`${product.name} added successfully!`);
    }

    console.log("Product seeding completed!");
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

addFeaturedProducts();
