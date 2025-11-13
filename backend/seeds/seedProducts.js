// seedProducts.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "../models/Product.js"; // adjust path if needed

dotenv.config();

const MONGO = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/vegbasket";

const sampleProducts = [
  // ✅ Vegetables
  { name: "Tomato (1kg)", price: 30, image: "/images/tomato.jpg", category: "vegetable", description: "Fresh red tomatoes" },
  { name: "Potato (1kg)", price: 25, image: "/images/potato.jpg", category: "vegetable", description: "Fresh potatoes" },
  { name: "Onion (1kg)", price: 40, image: "/images/onion.jpg", category: "vegetable", description: "Fresh onions" },
  { name: "Carrot (1kg)", price: 50, image: "/images/carrot.jpg", category: "vegetable", description: "Crunchy carrots" },
  { name: "Cabbage (1pc)", price: 35, image: "/images/cabbage.jpg", category: "vegetable", description: "Fresh cabbage" },
  { name: "Cauliflower (1pc)", price: 45, image: "/images/cauliflower.jpg", category: "vegetable", description: "Farm fresh cauliflower" },
  { name: "Spinach (1 bunch)", price: 20, image: "/images/spinach.jpg", category: "vegetable", description: "Green leafy spinach" },
  { name: "Green Peas (500g)", price: 35, image: "/images/peas.jpg", category: "vegetable", description: "Sweet green peas" },
  { name: "Ladyfinger (500g)", price: 30, image: "/images/ladyfinger.jpg", category: "vegetable", description: "Fresh ladyfinger" },
  { name: "Brinjal (1kg)", price: 45, image: "/images/brinjal.jpg", category: "vegetable", description: "Fresh brinjals" },

  // ✅ Grocery
  { name: "Wheat Flour (5kg)", price: 220, image: "/images/atta.jpg", category: "grocery", description: "Premium wheat flour" },
  { name: "Basmati Rice (1kg)", price: 120, image: "/images/rice.jpg", category: "grocery", description: "Long grain basmati rice" },
  { name: "Sugar (1kg)", price: 45, image: "/images/sugar.jpg", category: "grocery", description: "Pure white sugar" },
  { name: "Salt (1kg)", price: 20, image: "/images/salt.jpg", category: "grocery", description: "Iodized salt" },
  { name: "Turmeric Powder (100g)", price: 30, image: "/images/turmeric.jpg", category: "grocery", description: "Natural turmeric powder" },
  { name: "Red Chilli Powder (100g)", price: 40, image: "/images/redchilli.jpg", category: "grocery", description: "Hot red chilli powder" },
  { name: "Cooking Oil (1L)", price: 130, image: "/images/oil.jpg", category: "grocery", description: "Refined sunflower oil" },
  { name: "Tea Powder (250g)", price: 90, image: "/images/tea.jpg", category: "grocery", description: "Premium tea powder" },
  { name: "Toor Dal (1kg)", price: 150, image: "/images/toordal.jpg", category: "grocery", description: "Fresh toor dal" },
  { name: "Chana Dal (1kg)", price: 110, image: "/images/chanadal.jpg", category: "grocery", description: "Premium chana dal" },

  // Dairy
  { name: "Milk (1L)", price: 55, image: "/images/milk.jpg", category: "dairy", description: "Fresh cow milk" },
  { name: "Paneer (1kg)", price: 360, image: "/images/paneer.jpg", category: "dairy", description: "Fresh paneer" },
  { name: "Butter (500g)", price: 260, image: "/images/butter.jpg", category: "dairy", description: "Creamy butter" },
  { name: "Curd (1kg)", price: 80, image: "/images/curd.jpg", category: "dairy", description: "Thick homemade curd" },
  { name: "Ghee (500g)", price: 380, image: "/images/ghee.jpg", category: "dairy", description: "Pure cow ghee" },
  { name: "Cheese (200g)", price: 120, image: "/images/cheese.jpg", category: "dairy", description: "Processed cheese" },
  { name: "Buttermilk (1L)", price: 35, image: "/images/buttermilk.jpg", category: "dairy", description: "Refreshing buttermilk" },
  { name: "Lassi (500ml)", price: 40, image: "/images/lassi.jpg", category: "dairy", description: "Sweet chilled lassi" },
  { name: "Flavoured Milk (200ml)", price: 25, image: "/images/flavouredmilk.jpg", category: "dairy", description: "Delicious flavoured milk" },
  { name: "Cream (250ml)", price: 95, image: "/images/cream.jpg", category: "dairy", description: "Fresh dairy cream" }
];

async function seed() {
  try {
    await mongoose.connect(MONGO);
    console.log("✅ Connected to MongoDB");

    // Delete old products (optional)
    // await Product.deleteMany({});
    // console.log("🧹 Existing products cleared");

    const inserted = await Product.insertMany(sampleProducts);
    console.log(`✅ Inserted products: ${inserted.length}`);

    process.exit(0);
  } catch (err) {
    console.error("❌ Seed error:", err);
    process.exit(1);
  }
}

seed();
