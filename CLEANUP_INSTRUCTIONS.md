# Limpieza y Reorganización de Base de Datos

Para dejar solo 15 productos de aviación con las imágenes cargadas, sigue estos pasos:

## Opción 1: Ejecutar el script de seed (RECOMENDADO)

Ejecuta este comando en la terminal:

```bash
bun run seed:products
```

Este script va a:
1. ✅ Eliminar todos los productos existentes
2. ✅ Crear 15 nuevos productos de aviación
3. ✅ Cargar automáticamente las 10 imágenes de aviación (headset, gps, flightbag, radio, sunglasses, kneeboard, fueltester, watch, model, jacket)

**Nota:** Asegúrate que las variables de entorno estén configuradas:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

## Opción 2: Ejecutar la migración SQL manualmente

Si prefieres ejecutar la SQL directamente desde Supabase:

1. Ve a Supabase Dashboard → SQL Editor
2. Ejecuta el contenido del archivo: `supabase/migrations/20260413_cleanup_products.sql`

Este solo limpia los productos, pero no carga las imágenes

## Productos Finales

Los 15 productos de aviación que quedarán:

1. Aviation Headset Pro (con imagen)
2. Flight GPS Navigator (con imagen)
3. Pilot Flight Bag (con imagen)
4. Aviation Radio Transceiver (con imagen)
5. Pilot Sunglasses (con imagen)
6. Aircraft Kneeboard (con imagen)
7. Fuel Tester Kit (con imagen)
8. Pilot Watch (con imagen)
9. Aircraft Model Display (con imagen)
10. Aviation Jacket (con imagen)
11. Flight Simulator Pro
12. Aviation Charts Set
13. Cockpit Organizer
14. Pilot Logbook Digital
15. Aviation Safety Kit

## Solución de Problemas

**Error: "Missing Supabase environment variables"**
- Verifica que tu archivo `.env` o `.env.local` contenga:
  ```
  VITE_SUPABASE_URL=tu-url-aqui
  VITE_SUPABASE_ANON_KEY=tu-clave-aqui
  ```

**Comando no encontrado "bun"**
- Instala bun: `curl -fsSL https://bun.sh/install | bash`

**Las imágenes no se cargaron**
- Verifica que `src/assets/demo/` contenga los archivos jpg
- Revisa permisos en Supabase Storage
