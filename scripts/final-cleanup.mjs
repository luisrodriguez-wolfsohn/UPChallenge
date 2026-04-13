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

async function deleteAllInBatches() {
  console.log("🧹 Deleting products in batches...");
  let totalDeleted = 0;
  
  while (true) {
    // Get first 100 products
    const { data: batch } = await supabase
      .from("products")
      .select("id")
      .limit(100);

    if (!batch || batch.length === 0) {
      console.log(`✅ All ${totalDeleted} products deleted`);
      break;
    }

    // Delete this batch
    for (const product of batch) {
      await supabase.from("products").delete().eq("id", product.id);
    }
    
    totalDeleted += batch.length;
    console.log(`   Deleted ${totalDeleted} products...`);
  }
}

async function createProducts() {
  console.log("➕ Creating 15 new products...");
  
  // First check if products already exist
  const { data: existing } = await supabase.from("products").select("id");
  console.log(`   Existing products: ${existing?.length || 0}`);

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
  let uploaded = 0;
  
  for (const imgProduct of PRODUCTS_WITH_IMAGES) {
    const product = products.find(p => p.name === imgProduct.name);
    if (!product) {
      console.log(`   ⏭️  Skipped ${imgProduct.name} (no product)`);
      continue;
    }

    const imagePath = path.join(__dirname, "..", "src", "assets", "demo", imgProduct.imagePath);
    if (!fs.existsSync(imagePath)) {
      console.log(`   ⏭️  Skipped ${imgProduct.name} (no image)`);
      continue;
    }

    try {
      const imageBuffer = fs.readFileSync(imagePath);
      const fileName = `${product.id}/${imgProduct.imagePath}`;

      const { error: uploadError } = await supabase.storage
        .from("product-images")
        .upload(fileName, imageBuffer, { upsert: true });

      if (uploadError) {
        console.error(`   ❌ ${imgProduct.name}: ${uploadError.message}`);
        continue;
      }

      const { data } = supabase.storage.from("product-images").getPublicUrl(fileName);

      const { error: linkError } = await supabase
        .from("product_images")
        .insert({
          product_id: product.id,
          image_url: data.publicUrl,
          position: 0,
        });

      if (linkError) {
        console.error(`   ❌ ${imgProduct.name}: Link error`);
        continue;
      }

      console.log(`   ✅ ${product.name}`);
      uploaded++;
    } catch (e) {
      console.error(`   ❌ ${imgProduct.name}: ${e.message}`);
    }
  }
  
  console.log(`✅ Uploaded ${uploaded}/10 images`);
}

async function main() {
  console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("🎯 FINAL CLEANUP - LEAVING ONLY 15 PRODUCTS");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

  await deleteAllInBatches();
  
  // Small delay to ensure deletion propagated
  await new Promise(r => setTimeout(r, 1000));
  
  const products = await createProducts();
  
  if (products && products.length === 15) {
    await uploadImages(products);
  }

  console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("✅ ¡LISTO! Solo 15 productos en la BD");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
}

main().catch(console.error);
