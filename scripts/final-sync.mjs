import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = process.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const PRODUCTS = [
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

console.log("\n⏳ Waiting for database to sync...");
await new Promise(r => setTimeout(r, 3000));

console.log("🔍 Checking remaining products...");
const { count } = await supabase
  .from("products")
  .select("*", { count: "exact", head: true });

console.log(`   Current products: ${count}`);

if (count > 0) {
  console.log("⚠️  Still have products, cleaning again...");
  const { data: ids } = await supabase.from("products").select("id");
  
  for (const product of ids) {
    await supabase.from("products").delete().eq("id", product.id);
  }
  console.log(`   ✅ Deleted ${ids.length} remaining products`);
  
  await new Promise(r => setTimeout(r, 2000));
}

console.log("\n➕ Creating 15 new products...");
const { data: products, error } = await supabase
  .from("products")
  .insert(PRODUCTS.map(name => ({
    name,
    description: `Professional aviation product - ${name}`
  })))
  .select();

if (error) {
  console.error("❌ Error:", error.message);
  process.exit(1);
}

console.log(`✅ Created ${products.length} products`);

console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("✅ DATABASE CLEANED - 15 PRODUCTS ONLY");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
