# CFE - Sistema de Autenticación React

<div align="center">

![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-4.5-FF6B6B?style=for-the-badge)
![pnpm](https://img.shields.io/badge/pnpm-8.0-F69220?style=for-the-badge&logo=pnpm&logoColor=white)

**Sistema moderno de autenticación con React, rutas privadas y gestión de estado global**

[Demo](#demo) • [Características](#características) • [Instalación](#instalación) • [Uso](#uso) • [Documentación](#documentación)

</div>

---

## 📋 Tabla de Contenidos

- [Características](#características)
- [Tecnologías](#tecnologías)
- [Requisitos Previos](#requisitos-previos)
- [Instalación](#instalación)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Uso](#uso)
- [Scripts Disponibles](#scripts-disponibles)
- [Configuración](#configuración)
- [Rutas](#rutas)
- [Estado Global](#estado-global)
- [Componentes](#componentes)
- [Contribuir](#contribuir)
- [Licencia](#licencia)

---

## ✨ Características

- 🔐 **Autenticación completa** - Sistema de login y registro
- 🛡️ **Rutas privadas** - Protección de rutas mediante HOC
- 🎨 **UI Moderna** - Diseñada con shadcn/ui y Tailwind CSS
- 📦 **Estado Global** - Gestión eficiente con Zustand
- 💾 **Persistencia** - LocalStorage para sesiones
- 🎭 **Validaciones** - Formularios con validación en tiempo real
- 🔔 **Notificaciones** - Sistema de toasts para feedback
- 📱 **Responsive** - Diseño adaptable a todos los dispositivos
- ⚡ **Rápido** - Construido con Vite para desarrollo ultrarrápido
- 🎯 **TypeScript Ready** - Preparado para migrar a TypeScript

---

## 🛠️ Tecnologías

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| **React** | 18.3.1 | Framework UI |
| **Vite** | 5.4.11 | Build tool |
| **React Router DOM** | 6.28.0 | Enrutamiento |
| **Zustand** | 5.0.2 | Gestión de estado |
| **Tailwind CSS** | 3.4.15 | Estilos utility-first |
| **shadcn/ui** | Latest | Componentes UI |
| **Lucide React** | Latest | Iconos |
| **pnpm** | 8.x | Gestor de paquetes |

---

## 📦 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** >= 18.0.0
- **pnpm** >= 8.0.0
```bash
# Verificar versiones
node --version
pnpm --version

# Instalar pnpm si no lo tienes
npm install -g pnpm
```

---

## 🚀 Instalación

### 1. Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/cfe.git
cd cfe
```

### 2. Instalar dependencias
```bash
pnpm install
```

### 3. Iniciar servidor de desarrollo
```bash
pnpm dev
```

La aplicación estará disponible en `http://localhost:5173`

---

## 📁 Estructura del Proyecto
```
cfe/
├── public/                 # Archivos estáticos
├── src/
│   ├── components/        # Componentes reutilizables
│   │   └── ui/           # Componentes shadcn/ui
│   │       ├── button.jsx
│   │       ├── card.jsx
│   │       ├── input.jsx
│   │       └── label.jsx
│   ├── pages/            # Páginas de la aplicación
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── Home.jsx
│   ├── routes/           # Configuración de rutas
│   │   └── PrivateRoute.jsx
│   ├── store/            # Estado global Zustand
│   │   └── authStore.js
│   ├── utils/            # Funciones auxiliares
│   │   └── validateAuth.js
│   ├── lib/              # Librerías y configuraciones
│   │   └── utils.js
│   ├── App.jsx           # Componente principal
│   ├── main.jsx          # Punto de entrada
│   └── index.css         # Estilos globales
├── .gitignore
├── package.json
├── tailwind.config.js    # Configuración Tailwind
├── postcss.config.js     # Configuración PostCSS
├── vite.config.js        # Configuración Vite
└── README.md
```

---

## 💻 Uso

### Credenciales de prueba

Para probar la aplicación, usa cualquier email y contraseña (simulación):
```
Email: usuario@ejemplo.com
Password: cualquier-contraseña
```

### Flujo de autenticación

1. **Registro** (`/register`)
   - Ingresa email, contraseña y confirmación
   - Sistema valida y simula creación de cuenta
   - Redirección automática a login

2. **Login** (`/login`)
   - Ingresa credenciales
   - Sistema simula autenticación (2 segundos)
   - Redirección a página Home

3. **Home** (`/home`)
   - Ruta protegida (solo accesible autenticado)
   - Muestra información del usuario
   - Opción de cerrar sesión

---

## 📜 Scripts Disponibles
```bash
# Desarrollo
pnpm dev          # Inicia servidor de desarrollo

# Producción
pnpm build        # Construye para producción
pnpm preview      # Preview de build de producción

# Linting
pnpm lint         # Ejecuta ESLint
```

---

## ⚙️ Configuración

### Variables de entorno (opcional)

Crea un archivo `.env` en la raíz:
```env
VITE_API_URL=http://localhost:3000/api
VITE_APP_NAME=CFE
```

### Personalizar tema de Tailwind

Edita `tailwind.config.js`:
```js
export default {
  theme: {
    extend: {
      colors: {
        primary: '#3b82f6',
        secondary: '#10b981',
        // Tus colores personalizados
      },
    },
  },
}
```

---

## 🛣️ Rutas

| Ruta | Componente | Acceso | Descripción |
|------|-----------|--------|-------------|
| `/login` | Login.jsx | Público | Página de inicio de sesión |
| `/register` | Register.jsx | Público | Página de registro |
| `/home` | Home.jsx | Privado | Dashboard del usuario |
| `*` | - | - | Redirección a `/login` |

---

## 🗃️ Estado Global

### authStore.js

El store de Zustand maneja:
```javascript
{
  // Estado
  isAuthenticated: false,
  user: null,
  token: null,
  
  // Acciones
  login: (credentials) => {...},
  logout: () => {...},
  register: (userData) => {...},
  
  // Persistencia automática en localStorage
}
```

### Uso en componentes
```jsx
import { useAuthStore } from '@/store/authStore';

function MiComponente() {
  const { user, logout } = useAuthStore();
  
  return (
    <div>
      <p>Bienvenido {user?.name}</p>
      <button onClick={logout}>Cerrar sesión</button>
    </div>
  );
}
```

---

## 🧩 Componentes

### PrivateRoute

HOC para proteger rutas que requieren autenticación:
```jsx
<Route 
  path="/home" 
  element={
    <PrivateRoute>
      <Home />
    </PrivateRoute>
  } 
/>
```

### Componentes UI (shadcn)

- **Button** - Botones con variantes (default, destructive, outline, etc.)
- **Card** - Contenedores con sombra y bordes redondeados
- **Input** - Campos de entrada estilizados
- **Label** - Etiquetas para formularios

---

## 🎨 Personalización

### Agregar nuevos componentes de shadcn

1. Visita [ui.shadcn.com](https://ui.shadcn.com)
2. Selecciona el componente deseado
3. Copia el código en `src/components/ui/`
4. Importa y usa en tu componente
```jsx
import { Alert } from '@/components/ui/alert';

<Alert>Mi alerta personalizada</Alert>
```

---

## 🤝 Contribuir

Las contribuciones son bienvenidas. Para cambios importantes:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add: nueva característica'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📝 Roadmap

- [ ] Integración con API real
- [ ] Recuperación de contraseña
- [ ] Verificación de email
- [ ] Autenticación con OAuth (Google, GitHub)
- [ ] Roles y permisos
- [ ] Tests unitarios con Vitest
- [ ] Tests E2E con Playwright
- [ ] Migración a TypeScript
- [ ] Modo oscuro
- [ ] Internacionalización (i18n)

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

---

## 👥 Autor

**Jhon Cardenas C.**

- GitHub: jhoncardenas11 - (https://github.com/jhoncardenas11)
- LinkedIn: Jhon Cardenas C. - (https://www.linkedin.com/in/jhoncardenas11/)
- Email: jhoncardenas.11@gmail.com

---

## 🙏 Agradecimientos

- [shadcn/ui](https://ui.shadcn.com) por los componentes UI
- [Tailwind CSS](https://tailwindcss.com) por el sistema de diseño
- [Zustand](https://github.com/pmndrs/zustand) por la gestión de estado
- [Vite](https://vitejs.dev) por la increíble experiencia de desarrollo

---

<div align="center">

⭐ **Si este proyecto te fue útil, no olvides darle una estrella** ⭐

</div>