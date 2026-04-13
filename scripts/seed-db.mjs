import dotenv from 'dotenv';
import { createClient } from "@supabase/supabase-js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Load environment variables from .env file
dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const SUPABASE_URL = process.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = process.env.VITE_SUPABASE_PUBLISHABLE_KEY || process.env.VITE_SUPABASE_ANON_KEY;

if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error("❌ Error: Missing Supabase environment variables");
  console.error("   VITE_SUPABASE_URL:", SUPABASE_URL ? "✓" : "✗");
  console.error("   VITE_SUPABASE_PUBLISHABLE_KEY:", SUPABASE_KEY ? "✓" : "✗");
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// Product to image mapping
const PRODUCTS_WITH_IMAGES = [
  { name: "Aviation Headset Pro", imagePath: "headset.jpg" },
  { name: "Flight GPS Navigator", imagePath: "gps.jpg" },
  { name: "Pilot Flight Bag", imagePath: "flightbag.jpg" },
  { name: "Aviation Radio Transceiver", imagePath: "radio.jpg" },
  { name: "Pilot Sunglasses", imagePath: "sunglasses.jpg" },
  { name: "Aircraft Kneeboard", imagePath: "kneeboard.jpg" },
  { name: "Fuel Tester Kit", imagePath: "fueltester.jpg" },
  { name: "Pilot Watch", imagePath: "watch.jpg" },
  { name: "Aircraft Model Display", imagePath: "model.jpg" },
  { name: "Aviation Jacket", imagePath: "jacket.jpg" },
];

async function seedDatabase() {
  try {
    console.log("🧹 Cleaning up existing products...");
    
    // Get all products first
    const { data: allProducts } = await supabase
      .from("products")
      .select("id");

    // Delete all products
    if (allProducts && allProducts.length > 0) {
      const idList = allProducts.map(p => p.id);
      for (const id of idList) {
        await supabase.from("products").delete().eq("id", id);
      }
      console.log(`✅ Deleted ${idList.length} existing products`);
    }

    console.log("➕ Creating 15 aviation products...");
    
    const productNames = [
      "Aviation Headset Pro",
      "Flight GPS Navigator",
      "Pilot Flight Bag",
      "Aviation Radio Transceiver",
      "Pilot Sunglasses",
      "Aircraft Kneeboard",
      "Fuel Tester Kit",
      "Pilot Watch",
      "Aircraft Model Display",
      "Aviation Jacket",
      "Flight Simulator Pro",
      "Aviation Charts Set",
      "Cockpit Organizer",
      "Pilot Logbook Digital",
      "Aviation Safety Kit",
    ];

    // Create products
    const { data: products, error: insertError } = await supabase
      .from("products")
      .insert(
        productNames.map((name) => ({
          name,
          description: `Professional ${name.toLowerCase()} for aviation professionals`,
        }))
      )
      .select();

    if (insertError) {
      console.error("❌ Error inserting products:", insertError);
      return;
    }

    console.log(`✅ Created ${products?.length || 0} products`);

    // Upload images and link them to products
    console.log("📸 Uploading product images...");

    for (const productWithImage of PRODUCTS_WITH_IMAGES) {
      const product = products?.find((p) => p.name === productWithImage.name);
      if (!product) {
        console.warn(`⚠️  Product not found: ${productWithImage.name}`);
        continue;
      }

      const imagePath = path.join(
        __dirname,
        "..",
        "src",
        "assets",
        "demo",
        productWithImage.imagePath
      );

      if (!fs.existsSync(imagePath)) {
        console.warn(`⚠️  Image not found: ${imagePath}`);
        continue;
      }

      try {
        // Read image file
        const imageBuffer = fs.readFileSync(imagePath);
        const fileName = `${product.id}/${productWithImage.imagePath}`;

        // Upload to storage
        const { error: uploadError } = await supabase.storage
          .from("product-images")
          .upload(fileName, imageBuffer, {
            cacheControl: "3600",
            upsert: true,
          });

        if (uploadError) {
          console.error(`❌ Error uploading ${fileName}:`, uploadError);
          continue;
        }

        // Get public URL
        const { data } = supabase.storage
          .from("product-images")
          .getPublicUrl(fileName);

        // Insert image record
        const { error: dbError } = await supabase
          .from("product_images")
          .insert({
            product_id: product.id,
            image_url: data.publicUrl,
            position: 0,
          });

        if (dbError) {
          console.error(`❌ Error linking image ${fileName}:`, dbError);
          continue;
        }

        console.log(`✅ ${product.name} - ${productWithImage.imagePath}`);
      } catch (error) {
        console.error(`❌ Error processing ${productWithImage.imagePath}:`, error);
      }
    }

    console.log("\n🎉 Database seeding completed!");
    console.log("📊 Summary: 15 aviation products with up to 10 loaded images");
  } catch (error) {
    console.error("❌ Fatal error:", error);
    process.exit(1);
  }
}

seedDatabase();
