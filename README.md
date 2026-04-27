# 🆕 Actualizaciones y Nuevas Funcionalidades

Se implementaron las siguientes funcionalidades:

- Registro de usuario (Sign Up)
- Inicio de sesión (Sign In)
- Cierre de sesión y menú de usuario
- Gestión de permisos de administrador
- CRUD de características de producto
- Visualización de características en el detalle de producto

Puedes ver capturas de cada sección a continuación (guarda las imágenes en `public/printscreens/`):

### Registro de usuario
![Registro](public/printscreens/register.png)

### Inicio de sesión
![Login](public/printscreens/login.png)

### Menú de usuario y cierre de sesión
![Logout](public/printscreens/logout-menu.png)

### Panel de administración de usuarios
![Admin Users](public/printscreens/admin-users.png)

### CRUD de características de producto
![Admin Features](public/printscreens/admin-features.png)

### Visualización de características en detalle de producto
![Product Features](public/printscreens/product-features.png)

# Aeroflow - Seamless Shopping

Una plataforma de comercio electrónico moderna diseñada para proporcionar una experiencia de compra fluida y sin fricción.

---

## 📋 Información del Proyecto

**Institución:** Wolfsohn

### Equipo

| Miembro | Rol |
|---------|-----|
| Eliel Maslaton | Scrum Master |
| Ilan Manbrut | Designer |
| Iair Cywiner | QA Tester |
| Iair Dana | QA Tester |
| Abner Cohen | Business Developer |
| Abraham Goldberg | Business Developer |

### Profesores

- Luis Rodriguez
- Ariel Agrandik
- Lorena Gonzales

---

## 🏗️ Arquitectura del Proyecto

### Descripción General

Aeroflow es una aplicación web full-stack construida con tecnologías modernas, diseñada para proporcionar una experiencia de usuario optimizada en comercio electrónico. La arquitectura implementa una separación clara entre frontend y backend, utilizando una base de datos en tiempo real.

### Stack Tecnológico

#### Frontend
- **Framework:** React 19 (TypeScript)
- **Build Tool:** Vite
- **Styling:** Tailwind CSS + PostCSS
- **Testing:** Vitest + React Testing Library
- **UI Components:** Shadcn/ui (componentes accesibles reutilizables)

#### Backend
- **Database:** Supabase (PostgreSQL)
- **ORM/Client:** Supabase JS Client
- **Real-time:** Supabase Realtime

#### Development & Build
- **Package Manager:** Bun
- **Linting:** ESLint
- **Task Runner:** Vite

### Estructura del Proyecto

```
aeroflow-seamless-shopping/
├── src/
│   ├── components/              # Componentes React reutilizables
│   │   ├── ui/                 # Componentes UI base (shadcn)
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── ProductCard.tsx
│   │   ├── SearchBar.tsx
│   │   ├── CategoryList.tsx
│   │   └── Layout.tsx
│   ├── pages/                   # Páginas de la aplicación
│   │   ├── Index.tsx           # Home
│   │   ├── ProductDetail.tsx   # Detalle de producto
│   │   ├── Admin.tsx           # Panel administrativo
│   │   ├── AddProduct.tsx      # Agregar producto
│   │   └── NotFound.tsx        # 404
│   ├── hooks/                   # Custom React Hooks
│   │   ├── use-mobile.tsx      # Responsive hook
│   │   └── use-toast.ts        # Toast notifications
│   ├── integrations/            # Integraciones externas
│   │   └── supabase/           # Cliente de Supabase
│   │       ├── client.ts       # Instancia del cliente
│   │       └── types.ts        # Tipos de datos
│   ├── lib/                     # Utilidades
│   │   └── utils.ts            # Funciones helper
│   ├── App.tsx                 # Componente raíz
│   ├── main.tsx                # Punto de entrada
│   └── index.css               # Estilos globales
├── public/                      # Activos estáticos
│   ├── favicon.svg             # Favicon
│   └── robots.txt
├── supabase/                    # Configuración de Supabase
│   ├── config.toml             # Config local
│   └── migrations/             # Migraciones de BD
├── index.html                  # HTML principal
├── vite.config.ts              # Configuración Vite
├── vitest.config.ts            # Configuración tests
├── tailwind.config.ts          # Configuración Tailwind
├── tsconfig.json               # Configuración TypeScript
├── postcss.config.js           # Configuración PostCSS
├── eslint.config.js            # Configuración ESLint
├── components.json             # Configuración shadcn
└── package.json                # Dependencias
```

### Flujo de Arquitectura

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENTE (Browser)                        │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              React Application (TypeScript)             │  │
│  │                                                          │  │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │  │
│  │  │   Pages      │  │ Components   │  │ Custom Hooks │ │  │
│  │  │              │  │              │  │              │ │  │
│  │  │ - Index      │  │ - Shadcn UI  │  │ - use-mobile │ │  │
│  │  │ - Detail     │  │ - Layout     │  │ - use-toast  │ │  │
│  │  │ - Admin      │  │ - ProductCard│  │              │ │  │
│  │  │ - AddProduct │  │ - SearchBar  │  │              │ │  │
│  │  │              │  │ - Header     │  │              │ │  │
│  │  │              │  │ - Footer     │  │              │ │  │
│  │  └──────────────┘  └──────────────┘  └──────────────┘ │  │
│  │                           ▲                            │  │
│  │                           │                            │  │
│  │                   ┌────────────────┐                  │  │
│  │                   │ Supabase Client│                  │  │
│  │                   │     (JS SDK)   │                  │  │
│  │                   └────────────────┘                  │  │
│  └──────────────────────────────────────────────────────────┘  │
│                           │                                     │
└───────────────────────────┼─────────────────────────────────────┘
                            │ HTTPS/WebSocket
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│                    SERVIDOR (Supabase)                          │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │         Supabase Backend (PostgreSQL)                   │  │
│  │                                                          │  │
│  │  ┌─────────────────┐  ┌──────────────────────────────┐ │  │
│  │  │  PostgreSQL DB  │  │  Realtime Subscriptions     │ │  │
│  │  │                 │  │  (WebSocket)                │ │  │
│  │  │  - Products     │  │                            │ │  │
│  │  │  - Categories   │  │  - Live product updates    │ │  │
│  │  │  - Orders       │  │  - Notifications           │ │  │
│  │  │  - Users        │  │  - Inventory changes       │ │  │
│  │  │  - Auth         │  │                            │ │  │
│  │  └─────────────────┘  └──────────────────────────────┘ │  │
│  │                                                          │  │
│  │  ┌─────────────────────────────────────────────────┐   │  │
│  │  │         GraphQL/REST API                        │   │  │
│  │  │  (PostgREST - Automatic API generation)       │   │  │
│  │  └─────────────────────────────────────────────────┘   │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

### Componentes Principales

#### 1. **Capa de Presentación (UI Components)**
- Componentes Shadcn/ui para interfaz consistente
- Layout responsivo
- Integración con Tailwind CSS

#### 2. **Capa de Lógica (Pages & Hooks)**
- Páginas principales (catálogo, detalle, admin)
- Custom hooks para estados reutilizables
- Manejo de responsividad

#### 3. **Capa de Integración (Supabase)**
- Cliente Supabase inicializado
- Tipos TypeScript para seguridad
- Conexión a base de datos en tiempo real

#### 4. **Base de Datos**
- PostgreSQL alojado en Supabase
- Migraciones versionadas
- Soporte para realtime updates

---

## 🚀 Instalación y Configuración

### Requisitos Previos
- Node.js 18+ o Bun
- Cuenta de Supabase
- Git

### Pasos de Instalación

```bash
# Clonar el repositorio
git clone <repository-url>
cd aeroflow-seamless-shopping

# Instalar dependencias (usar Bun)
bun install

# Configurar variables de entorno
# Crear archivo .env.local con credenciales de Supabase
# VITE_SUPABASE_URL=<tu-url>
# VITE_SUPABASE_ANON_KEY=<tu-key>

# Ejecutar servidor de desarrollo
bun dev

# Ejecutar tests
bun test

# Build para producción
bun run build
```

---

## 📝 Migraciones de Base de Datos

Las migraciones se encuentran en `supabase/migrations/`. Para aplicar migraciones locales:

```bash
supabase migration up
```

---

## 🧪 Testing

El proyecto utiliza Vitest y React Testing Library para testing unitario y de integración.

```bash
# Ejecutar tests
bun test

# Watch mode
bun test --watch

# Coverage
bun test --coverage
```

---

## 📦 Build y Deployment

```bash
# Build de producción
bun run build

# Preview de build local
bun run preview
```

---

## 📚 Referencias

- [React Documentation](https://react.dev)
- [Supabase Documentation](https://supabase.com/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Vite Guide](https://vitejs.dev)
- [Shadcn/ui](https://ui.shadcn.com)

---

## 📄 Licencia

Este proyecto está desarrollado como parte del programa educativo de Wolfsohn.

---

**Última actualización:** Abril 2026
