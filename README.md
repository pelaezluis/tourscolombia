# Colombia Tours - Landing Page

Una landing page moderna y profesional para una empresa de turismo que ofrece paquetes de tours en Colombia.

## 📋 Características

### ✨ Secciones Principales

1. **Navbar Sticky** - Navegación responsiva con menú hamburguesa para móviles
2. **Hero Section** - Sección de impacto visual con call-to-action
3. **Destinos Principales** - 6 destinos destacados de Colombia con hover effects
4. **Paquetes de Tours** - 8 paquetes turísticos completos con filtros
5. **Modal Interactivo** - Detalles completos de cada paquete con:
   - Itinerario detallado día a día
   - Duración y número de personas
   - Ubicaciones incluidas
   - Servicios incluidos
   - Opción de reserva

6. **Testimonios** - Opiniones de clientes con valoraciones
7. **Por Qué Elegirnos** - 6 razones destacadas con iconos
8. **Contacto** - Formulario y información de contacto
9. **Footer** - Enlaces, redes sociales y newsletter

### 🎨 Diseño

- **Responsive**: Funciona perfectamente en desktop, tablet y móvil
- **Moderno**: Diseño limpio con colores profesionales (dorado y azul oscuro)
- **Animaciones**: Transiciones suaves y efectos hover
- **Accesibilidad**: Semántica HTML correcta y navegación intuitiva

### 🔧 Características Técnicas

- **8 Paquetes turísticos** con datos completos:
  - Cartagena
  - Tayrona
  - Eje Cafetero
  - Bogotá
  - Paraíso Tropical Completo
  - Medellín
  - Playas del Caribe
  - Aventura Extrema

- **Sistema de Filtros** por categoría:
  - Playas
  - Montaña
  - Ciudades
  - Aventura

- **Funcionalidades JavaScript**:
  - Filtrado dinámico de paquetes
  - Modal con detalles interactivos
  - Formularios funcionales
  - Navegación suave
  - Menú responsivo

## 📁 Estructura de Archivos

```
tours/
├── index.html       # Archivo principal HTML
├── styles.css       # Estilos CSS completos
├── script.js        # Funcionalidad JavaScript
└── README.md        # Este archivo
```

## 🚀 Uso

1. Descarga los tres archivos (index.html, styles.css, script.js) en la misma carpeta
2. Abre el archivo `index.html` en tu navegador
3. ¡Disfruta explorando los paquetes!

## 💡 Personalización

### Cambiar Información de Contacto

Edita en `index.html` la sección de contacto:
```html
<p>+57 (1) 234-5678</p>  <!-- Teléfono -->
<p>info@colombiatours.com</p>  <!-- Email -->
<p>Carrera 7 #122-33, Bogotá, Colombia</p>  <!-- Ubicación -->
```

### Modificar Paquetes

En `script.js`, edita el array `paquetes` para agregar, modificar o eliminar paquetes:

```javascript
{
    id: 1,
    nombre: "Nombre del Paquete",
    descripcion: "Descripción corta",
    categoria: "playa", // playa, montaña, ciudad, aventura
    dias: 4,
    personas: 2,
    ubicaciones: ["Destino 1", "Destino 2"],
    precio: "$1,299,000",
    precioNum: 1299000,
    imagen: "URL de imagen",
    itinerario: ["Día 1: ...", "Día 2: ..."],
    incluye: ["Servicio 1", "Servicio 2"]
}
```

### Cambiar Colores

En `styles.css`, modifica las variables de color:
```css
:root {
    --primary-color: #D4A574;      /* Color dorado */
    --secondary-color: #2C3E50;    /* Color azul oscuro */
    --accent-color: #E74C3C;       /* Color rojo */
}
```

### Cambiar Imágenes

Reemplaza las URLs de Unsplash por tus propias imágenes en:
- Hero section background
- Imágenes de destinos
- Imágenes de paquetes

## 📱 Puntos de Quiebre Responsive

- **Desktop**: Pantallas > 1024px
- **Tablet**: 768px - 1024px
- **Móvil**: < 768px
- **Móvil Pequeño**: < 480px

## 🎯 SEO Básico

Para mejorar el posicionamiento en buscadores:

1. Actualiza el `<title>` en HTML
2. Agrega meta description
3. Usa palabras clave en los títulos (h1, h2)
4. Optimiza imágenes con atributos alt

Ejemplo:
```html
<meta name="description" content="Descubre los mejores paquetes de tours en Colombia. Playas, montaña, aventura y ciudades.">
```

## 📊 Ancho de Contenedor

El contenedor tiene máximo ancho de 1200px para mejor legibilidad en pantallas muy grandes.

## 🔐 Seguridad

- Valida todos los formularios antes de enviar
- Usa HTTPS en producción
- Protege la información de contacto del lado del servidor

## 🚀 Mejoras Futuras Recomendadas

1. Integrar con backend para guardar reservas
2. Agregar sistema de pagos
3. Incluir galería de fotos
4. Blog con experiencias de viajeros
5. Chat en vivo
6. Sistema de reviews integrado
7. Multiidioma
8. SEO avanzado y sitemap
9. Google Analytics
10. Optimización de imágenes (WebP, lazy loading)

## 📄 Licencia

Este proyecto es de código abierto y puede ser utilizado libremente.

## ✉️ Contacto

Para consultas o sugerencias sobre la landing page, contacta con el equipo de turismo.

---

**Última actualización**: Noviembre 2025
