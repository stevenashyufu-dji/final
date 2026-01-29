import { db } from "../lib/db";
import { products } from "../lib/schema";

const sampleProducts = [
    {
        name: "Urban Headphones",
        slug: "urban-headphones",
        description: "Premium noise-cancelling headphones for the city commuter. Features 30-hour battery life and studio-quality sound.",
        price: 199.00,
        image: "🎧",
        category: "Accessories",
        rating: 4.8
    },
    {
        name: "Smart Watch Pro",
        slug: "smart-watch-pro",
        description: "Fitness tracking, health monitoring, and seamless connectivity right on your wrist.",
        price: 299.99,
        image: "⌚",
        category: "Electronics",
        rating: 4.9
    },
    {
        name: "Travel Backpack",
        slug: "travel-backpack",
        description: "Water-resistant, ergonomic design with plenty of pockets for all your gadgets.",
        price: 89.50,
        image: "🎒",
        category: "Bags",
        rating: 4.7
    },
    {
        name: "Minimalist Sneakers",
        slug: "minimalist-sneakers",
        description: "Comfort meets style. Breathable mesh upper with a supportive sole for all-day wear.",
        price: 120.00,
        image: "👟",
        category: "Footwear",
        rating: 4.5
    },
    {
        name: "Vintage Camera",
        slug: "vintage-camera",
        description: "Capture moments with a classic touch. Restored vintage film camera with a modern lens.",
        price: 450.00,
        image: "📷",
        category: "Electronics",
        rating: 5.0
    },
    {
        name: "Designer Sunglasses",
        slug: "designer-sunglasses",
        description: "UV protection with a chic frame implementation. Perfect for sunny days.",
        price: 150.00,
        image: "🕶️",
        category: "Accessories",
        rating: 4.6
    }
];

async function seed() {
    console.log("🌱 Seeding database...");
    try {
        for (const product of sampleProducts) {
            await db.insert(products).values(product).run();
        }
        console.log("✅ Database seeded successfully!");
    } catch (error) {
        console.error("❌ Error seeding database:", error);
    }
}

seed();
