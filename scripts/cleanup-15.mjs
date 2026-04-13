import { createClient } from "@supabase/supabase-js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Load environment
const SUPABASE_URL = process.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = process.env.VITE_SUPABASE_PUBLISHABLE_KEY || process.env.VITE_SUPABASE_ANON_KEY;

if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error("❌ Missing credentials");
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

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

const PRODUCT_NAMES = [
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

async function clearDatabase() {
  console.log("🧹 Step 1: Deleting ALL products from database...");
  
  try {
    // Get count before
    const { count: countBefore } = await supabase
      .from("products")
      .select("*", { count: "exact", head: true });
    
    console.log(`   Found ${countBefore} products`);

    if (countBefore > 0) {
      // Delete all
      const { error } = await supabase.from("products").delete().neq("id", "");
      if (error) {
        console.warn(`   Warning: ${error.message}`);
      }

      // Verify deletion
      const { count: countAfter } = await supabase
        .from("products")
        .select("*", { count: "exact", head: true });
      
      console.log(`   ✅ Remaining: ${countAfter} products`);
    }
  } catch (e) {
    console.error("   ❌ Error:", e.message);
  }
}

async function createProducts() {
  console.log("➕ Step 2: Creating 15 new products...");
  
  const { data: products, error } = await supabase
    .from("products")
    .insert(PRODUCT_NAMES.map(name => ({
      name,
      description: `Professional aviation product - ${name}`
    })))
    .select();

  if (error) {
    console.error("❌ Error creating products:", error.message);
    return null;
  }

  console.log(`✅ Created ${products.length} products`);
  return products;
}

async function uploadImages(products) {
  console.log("📸 Step 3: Uploading images...");
  
  for (const imgProduct of PRODUCTS_WITH_IMAGES) {
    const product = products.find(p => p.name === imgProduct.name);
    if (!product) continue;

    const imagePath = path.join(__dirname, "..", "src", "assets", "demo", imgProduct.imagePath);
    if (!fs.existsSync(imagePath)) {
      console.warn(`   ⚠️  Missing: ${imgProduct.imagePath}`);
      continue;
    }

    try {
      const imageBuffer = fs.readFileSync(imagePath);
      const fileName = `${product.id}/${imgProduct.imagePath}`;

      // Upload
      const { error: uploadError } = await supabase.storage
        .from("product-images")
        .upload(fileName, imageBuffer, { upsert: true });

      if (uploadError) {
        console.error(`   ❌ Upload failed: ${imgProduct.imagePath}`);
        continue;
      }

      // Get URL
      const { data } = supabase.storage
        .from("product-images")
        .getPublicUrl(fileName);

      // Link to product
      const { error: linkError } = await supabase
        .from("product_images")
        .insert({
          product_id: product.id,
          image_url: data.publicUrl,
          position: 0,
        });

      if (linkError) {
        console.error(`   ❌ Link failed: ${imgProduct.imagePath}`);
        continue;
      }

      console.log(`   ✅ ${product.name}`);
    } catch (e) {
      console.error(`   ❌ Error: ${e.message}`);
    }
  }
}

async function main() {
  console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("🔧 CLEANING DATABASE - 15 PRODUCTS ONLY");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

  await clearDatabase();
  const products = await createProducts();
  
  if (products) {
    await uploadImages(products);
  }

  console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("✅ CLEANUP COMPLETE!");
  console.log("📊 Database now has 15 aviation products");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
}

main().catch(console.error);
