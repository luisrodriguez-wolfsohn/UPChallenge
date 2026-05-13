-- Crear tabla de disponibilidad de productos (fechas ocupadas)
CREATE TABLE IF NOT EXISTS product_availability (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    status TEXT DEFAULT 'booked' CHECK (status IN ('available', 'booked', 'maintenance')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Crear índice para búsquedas rápidas por producto
CREATE INDEX idx_product_availability_product_id ON product_availability(product_id);
CREATE INDEX idx_product_availability_dates ON product_availability(start_date, end_date);
