# 🏨 LuxeStay - Página Web de Hoteles

Una plataforma web moderna y completa para reservar hoteles de lujo alrededor del mundo.

## 📋 Características

- **Header Responsivo** con navegación y botones de Login/Register
- **Página de Inicio** con bienvenida y características principales
- **Página Sobre Nosotros** con historia de la empresa ficticia
- **Página de Hoteles** con:
  - 🔍 Buscador por nombre, ciudad o país
  - 💰 Filtro por precio
  - ⭐ Filtro por calificación
  - 📱 Tarjetas de hoteles con información esencial
- **Página de Detalle del Hotel** con:
  - 📸 Galería de imágenes
  - 📝 Descripción completa
  - 🛏️ Información de habitaciones
  - 🎯 Servicios y amenidades
  - 💳 Formulario de reserva con cálculo automático de precio
- **Página de Perfil de Usuario** con:
  - 📋 Gestión de reservas actuales
  - ✈️ Historial de viajes completados
  - 👤 Información personal editable
  - 💳 Gestión de métodos de pago
  - ⚙️ Preferencias de cuenta
- **Footer** con enlaces útiles y información de contacto
- **Responsive Design** optimizado para móviles, tablets y desktop

## 🗂️ Estructura del Proyecto

```
paginaWebHotel_PMG/
├── index.html                 # Página de inicio
├── assets/
│   ├── styles.css            # Estilos CSS compartidos
│   └── script.js             # Funcionalidad JavaScript
└── pages/
    ├── about.html            # Página Sobre Nosotros
    ├── hotels.html           # Listado de hoteles
    ├── hotel-detail.html     # Detalle del hotel
    └── user-profile.html     # Perfil de usuario
```

## 🚀 Cómo Usar

### Opción 1: Abrir directamente en el navegador
1. Navega a la carpeta del proyecto
2. Haz doble clic en `index.html`
3. ¡La página se abrirá en tu navegador predeterminado!

### Opción 2: Usar un servidor local (recomendado)

#### Con Python:
```bash
cd paginaWebHotel_PMG
python -m http.server 8000
# Luego abre http://localhost:8000 en tu navegador
```

#### Con Node.js (http-server):
```bash
npm install -g http-server
cd paginaWebHotel_PMG
http-server
```

#### Con Live Server (VS Code):
1. Instala la extensión "Live Server"
2. Haz clic derecho en `index.html`
3. Selecciona "Open with Live Server"

## 🎨 Características de Diseño

- **Color Scheme Premium**: Azul marino (#1e3a5f) con acentos dorados (#f59e0b)
- **Tipografía Moderna**: Segoe UI y fuentes del sistema
- **Componentes Interactivos**: 
  - Modales para login/register
  - Filtros en tiempo real
  - Transiciones suaves
  - Efectos hover elegantes
- **Diseño Responsivo**: Media queries para todos los dispositivos

## 💡 Funcionalidades JavaScript

### Modal de Autenticación
- `openLoginModal()` - Abre modal de login
- `closeLoginModal()` - Cierra modal de login
- `openRegisterModal()` - Abre modal de registro
- `closeRegisterModal()` - Cierra modal de registro

### Filtrado de Hoteles
- `filterHotels()` - Filtra hoteles por búsqueda, precio y calificación
- `updatePriceFilter()` - Actualiza el rango de precio dinámicamente
- `displayHotels()` - Muestra hoteles en la cuadrícula

### Detalles del Hotel
- `loadHotelDetail()` - Carga información del hotel seleccionado
- `changeMainImage()` - Cambia la imagen principal en la galería
- `reserveHotel()` - Procesa la reserva del hotel

### Perfil de Usuario
- `switchTab()` - Cambia entre pestañas del perfil
- `logout()` - Cierra la sesión del usuario

## 📊 Datos de Hoteles

La aplicación incluye 12 hoteles ficticios con información realista:

- 🇪🇸 España: Hotel Plaza Mayor, Hotel Mediterranean Vista, Sagrada Familia Barcelona
- 🇫🇷 Francia: Eiffel Tower Luxury
- 🇮🇹 Italia: Bell Tower Firenze, Venice Dreams
- 🇬🇧 Reino Unido: Big Ben Heritage
- 🇳🇱 Países Bajos: Amsterdam Gardens
- 🇨🇭 Suiza: Swiss Alps
- 🇩🇪 Alemania: German Castle
- 🇦🇹 Austria: Vienna Classic
- 🇨🇿 República Checa: Prague Romance

Cada hotel tiene:
- Nombre y ubicación
- Precio por noche ($180-$380)
- Calificación (4.4-5.0 estrellas)
- Descripción
- Tipo y capacidad de habitación

## 🔧 Personalización

### Cambiar Colores
Edita las variables CSS en `assets/styles.css`:
```css
:root {
    --primary-color: #1e3a5f;      /* Azul marino */
    --secondary-color: #2d5a8c;    /* Azul más claro */
    --accent-color: #f59e0b;       /* Dorado */
    /* ... más variables */
}
```

### Agregar Más Hoteles
En `assets/script.js`, agrega un objeto al array `hotelsData`:
```javascript
{
    id: 13,
    name: "Tu Hotel",
    location: "Ciudad, País",
    country: "País",
    price: 250,
    rating: 4.8,
    image: "url-imagen",
    description: "Descripción del hotel",
    roomType: "Tipo de habitación",
    roomCapacity: "Capacidad",
    roomSize: "Tamaño"
}
```

## 📱 Breakpoints Responsivos

- **Desktop**: > 768px (vista completa)
- **Tablet**: 481px - 768px (grid adaptado)
- **Mobile**: < 480px (una columna)

## ⚙️ Compatibilidad

- ✅ Chrome/Edge (versiones recientes)
- ✅ Firefox (versiones recientes)
- ✅ Safari (versiones recientes)
- ✅ Opera
- ✅ Navegadores móviles modernos

## 📝 Notas Adicionales

- El sistema de reserva es funcional pero realiza solo validación del lado del cliente
- Los datos se guardan en `sessionStorage` (se pierden al cerrar el navegador)
- Para un sistema de producción, se necesitaría:
  - Backend (Node.js, Python, PHP, etc.)
  - Base de datos (MongoDB, PostgreSQL, etc.)
  - Autenticación segura
  - Procesamiento de pagos
  - Comunicación API

## 👨‍💻 Autor

Páginas web de hoteles created with ❤️

## 📄 Licencia

Este proyecto es de código abierto y libre para usar, modificar y distribuir.

---

¡Disfruta explorando los mejores hoteles con LuxeStay! 🏨✨
