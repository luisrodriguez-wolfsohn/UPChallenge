-- ========================================
-- CRITICAL: CLEAN DATABASE - KEEP ONLY 15 PRODUCTS
-- Run this in Supabase SQL Editor
-- ========================================

BEGIN;

-- Delete all product_images first
DELETE FROM public.product_images;

-- Delete all products
DELETE FROM public.products;

-- Now insert only 15 aviation products
INSERT INTO public.products (name, description) VALUES
  ('Aviation Headset Pro', 'Professional aviation headset with noise cancellation'),
  ('Flight GPS Navigator', 'Advanced GPS navigation system for aircraft'),
  ('Pilot Flight Bag', 'Durable flight bag designed for pilots'),
  ('Aviation Radio Transceiver', 'High-quality aviation radio for communications'),
  ('Pilot Sunglasses', 'UV protection sunglasses designed for pilots'),
  ('Aircraft Kneeboard', 'Practical kneeboard for flight planning'),
  ('Fuel Tester Kit', 'Professional fuel testing kit for aircraft'),
  ('Pilot Watch', 'Precision watch for aviation professionals'),
  ('Aircraft Model Display', 'Scale model for cockpit or office'),
  ('Aviation Jacket', 'Technical aviation jacket with multiple pockets'),
  ('Flight Simulator Pro', 'Premium flight simulation software'),
  ('Aviation Charts Set', 'Complete set of aviation charts and maps'),
  ('Cockpit Organizer', 'Efficient cockpit organization system'),
  ('Pilot Logbook Digital', 'Digital logbook for aviation records'),
  ('Aviation Safety Kit', 'Complete safety equipment for pilots');

COMMIT;
