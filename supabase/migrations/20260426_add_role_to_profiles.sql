-- Añadir columna 'role' para gestión de permisos de administrador
ALTER TABLE public.profiles 
ADD COLUMN role TEXT DEFAULT 'user' CHECK (role IN ('user', 'admin'));
