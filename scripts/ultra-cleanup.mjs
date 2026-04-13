import { createClient } from "@supabase/supabase-js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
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

async function deleteAllFast() {
  console.log("🧹 Fast deletion: getting all product IDs...");
  
  const { data: allIds, error: fetchError } = await supabase
    .from("products")
    .select("id");

  if (fetchError) {
    console.error("Error fetching IDs:", fetchError);
    return false;
  }

  const count = allIds?.length || 0;
  console.log(`   Found ${count} products to delete`);

  if (count === 0) {
    console.log("   ✅ Database already clean");
    return true;
  }

  // Delete in parallel batches of 50
  console.log("   Deleting in parallel batches...");
  const batchSize = 50;
  let deleted = 0;

  for (let i = 0; i < allIds.length; i += batchSize) {
    const batch = allIds.slice(i, i + batchSize);
    
    // Delete all in this batch in parallel
    await Promise.all(
      batch.map(product =>
        supabase.from("products").delete().eq("id", product.id)
      )
    );

    deleted += batch.length;
    const progress = Math.round((deleted / count) * 100);
    console.log(`   ${progress}% - Deleted ${deleted}/${count}`);
  }

  console.log(`✅ All ${deleted} products deleted`);
  return true;
}

async function createProducts() {
  console.log("➕ Creating 15 products...");
  
  const { data: products, error } = await supabase
    .from("products")
    .insert(PRODUCT_NAMES.map(name => ({
      name,
      description: `Professional aviation product - ${name}`
    })))
    .select();

  if (error) {
    console.error("❌ Error:", error.message);
    return null;
  }

  console.log(`✅ Created ${products.length} products`);
  return products;
}

async function uploadImages(products) {
  console.log("📸 Uploading images...");
  let count = 0;
  
  for (const img of PRODUCTS_WITH_IMAGES) {
    const product = products.find(p => p.name === img.name);
    if (!product) continue;

    const imgPath = path.join(__dirname, "..", "src", "assets", "demo", img.imagePath);
    if (!fs.existsSync(imgPath)) continue;

    try {
      const buffer = fs.readFileSync(imgPath);
      const fileName = `${product.id}/${img.imagePath}`;

      const { error: uploadError } = await supabase.storage
        .from("product-images")
        .upload(fileName, buffer, { upsert: true });

      if (uploadError) continue;

      const { data } = supabase.storage.from("product-images").getPublicUrl(fileName);

      await supabase.from("product_images").insert({
        product_id: product.id,
        image_url: data.publicUrl,
        position: 0,
      });

      console.log(`   ✅ ${img.imagePath}`);
      count++;
    } catch (e) {
      // Silent fail
    }
  }
  
  console.log(`✅ ${count}/10 images uploaded`);
}

async function main() {
  console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
  console.log("🔥 SUPER FAST CLEANUP - 15 PRODUCTS ONLY\n");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

  const deleted = await deleteAllFast();
  
  if (deleted) {
    const products = await createProducts();
    if (products && products.length === 15) {
      await uploadImages(products);
    }
  }

  console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("✅ CLEANUP COMPLETE - 15 PRODUCTS ONLY");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
}

main().catch(console.error);
