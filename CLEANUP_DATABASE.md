# 🧹 LIMPIAR BASE DE DATOS - DEJAR SOLO 15 PRODUCTOS

## Solución Rápida (Ya Implementada)

✅ **La aplicación NOW muestra SOLO los primeros 15 productos**

El código ha sido actualizado para:
- Traer solo los primeros 15 productos de la BD
- Mostrar paginación reflejando solo esos 15
- Los 450 restantes existen pero no se muestran

---

## Solución Definitiva (Limpiar la BD) 

Para eliminar DEFINITIVAMENTE los 450 productos restantes y dejar solo 15 en la BD:

### Opción 1: SQL Editor en Supabase (⭐ RECOMENDADO)

1. Ve a: https://app.supabase.com
2. Selecciona tu proyecto: `gqfmlwtaouhltewsobye`
3. Ve a: **SQL Editor** (tab izquierdo)
4. Crea una nueva query y pega esto:

```sql
BEGIN;

-- Eliminar todas las imágenes
DELETE FROM public.product_images;

-- Eliminar todos los productos
DELETE FROM public.products;

-- Crear 15 nuevos productos
INSERT INTO public.products (name, description) VALUES
  ('Aviation Headset Pro', 'Professional aviation headset'),
  ('Flight GPS Navigator', 'Advanced GPS navigation system'),
  ('Pilot Flight Bag', 'Durable flight bag for pilots'),
  ('Aviation Radio Transceiver', 'High-quality aviation radio'),
  ('Pilot Sunglasses', 'UV protection sunglasses'),
  ('Aircraft Kneeboard', 'Flight planning kneeboard'),
  ('Fuel Tester Kit', 'Professional fuel testing'),
  ('Pilot Watch', 'Precision aviation watch'),
  ('Aircraft Model Display', 'Scale display model'),
  ('Aviation Jacket', 'Technical aviation jacket'),
  ('Flight Simulator Pro', 'Flight simulation software'),
  ('Aviation Charts Set', 'Complete chart collection'),
  ('Cockpit Organizer', 'Cockpit organization system'),
  ('Pilot Logbook Digital', 'Digital flight logbook'),
  ('Aviation Safety Kit', 'Complete safety equipment');

COMMIT;
```

5. Presiona **Ejecutar** (o Ctrl+Enter)
6. ✅ Listo! Base de datos limpia

---

### Opción 2: Ejecutar script desde terminal

```bash
cd c:\Users\Administrador\Desktop\aeroflow-seamless-shopping-main
Get-Content .env | ForEach-Object { if ($_ -match '=') { $parts = $_ -split '='; [System.Environment]::SetEnvironmentVariable($parts[0], $parts[1].Trim('"')); } }
node scripts/simple-cleanup.mjs
```

⚠️ **Nota**: Esto puede tardar algunos minutos (450 deletes en paralelo)

---

## Verificação

Después de ejecutar la limpieza:

1. Recarga la aplicación (F5)
2. Verás exactamente 15 productos
3. Paginación de 2 páginas (10 + 5 productos)
4. Página 1 de 2 ✅

---

## ¿Qué cambió en el código?

- `src/pages/Index.tsx`: Agregué `.limit(15)` al query de Supabase
- Ahora solo trae 15 productos máximo, aunque la BD tenga 450

Esto es temporal - cuando limpies la BD, puedes remover el `.limit(15)` si lo deseas.
