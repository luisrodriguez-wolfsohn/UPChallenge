import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = process.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error("❌ Missing credentials");
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

async function main() {
  console.log("\n🎯 DELETING ALL PRODUCTS...");

  // Step 1: Delete all images
  console.log("   1️⃣ Deleting all images...");
  let imgCount = 0;
  while (true) {
    const { data, count } = await supabase
      .from("product_images")
      .select("id", { count: "exact", head: true })
      .limit(1);
    
    if (count === 0) break;
    
    const { data: ids } = await supabase.from("product_images").select("id").limit(100);
    
    for (const img of ids) {
      await supabase.from("product_images").delete().eq("id", img.id);
    }
    imgCount += ids.length;
  }
  console.log(`   ✅ Deleted ${imgCount} images`);

  // Step 2: Delete all products
  console.log("   2️⃣ Deleting all products...");
  let prodCount = 0;
  while (true) {
    const { count } = await supabase
      .from("products")
      .select("*", { count: "exact", head: true });
    
    if (count === 0) break;
    
    const { data: ids } = await supabase.from("products").select("id").limit(100);
    
    for (const prod of ids) {
      await supabase.from("products").delete().eq("id", prod.id);
    }
    prodCount += ids.length;
  }
  console.log(`   ✅ Deleted ${prodCount} products`);

  // Step 3: Create 15 new products
  console.log("   3️⃣ Creating 15 products...");
  const products = [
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

  const { data: created, error } = await supabase
    .from("products")
    .insert(products.map(name => ({
      name,
      description: `Professional aviation product - ${name}`
    })))
    .select();

  if (error) {
    console.error("❌ Error creating products:", error);
    process.exit(1);
  }

  console.log(`   ✅ Created ${created.length} products`);

  console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("✅ SUCCESS - 15 PRODUCTS ONLY");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
}

main().catch(e => {
  console.error("❌ Error:", e.message);
  process.exit(1);
});
