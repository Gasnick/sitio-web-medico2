# GUÍA DE PERSONALIZACIÓN - Instituto Médico Marinelli

## 📝 Cambios Más Comunes

### 1️⃣ Cambiar Nombre de la Institución

Busca y reemplaza "Instituto Marinelli" por tu nombre en:
- `src/pages/index.html` (navbar brand)
- Todos los archivos HTML en `src/pages/`
- `README.md`

**Búsqueda global:**
```
Instituto <span>Marinelli</span>
↓
Tu Instituto <span>Tu Nombre</span>
```

### 2️⃣ Cambiar Información de Contacto

**Ubicaciones a actualizar:**
1. **Todos los archivos** - Busca estos valores:
   - `+1 (555) 123-4567` → Tu teléfono
   - `+1 (555) 987-6543` → Tu teléfono emergencias
   - `info@marinelli.com` → Tu email
   - `https://wa.me/1555123467` → Tu WhatsApp

2. **Footer** - En cada página en la sección `<footer>`
3. **Página de Contacto** (`contacto.html`)
4. **Mapa** - Actualiza las coordenadas de Google Maps

### 3️⃣ Cambiar Colores del Sitio

Edita `src/assets/css/main.css` en la sección `:root`:

```css
:root {
  --primary-color: #0d6efd;      /* Cambiar a tu color principal */
  --secondary-color: #00a8cc;     /* Cambiar a tu color secundario */
  --accent-color: #ff6b6b;        /* Color de acentos */
  --dark-color: #1a1a1a;          /* Color oscuro del texto */
  --light-color: #f8f9fa;         /* Color claro del fondo */
  --text-color: #333333;          /* Color del texto */
  --border-radius: 8px;           /* Redondez de bordes */
  --transition: all 0.3s ease;    /* Animaciones */
}
```

**Ejemplos de paletas profesionales:**

**Opción A - Azul Clásico:**
```css
--primary-color: #003d82;
--secondary-color: #0066cc;
--accent-color: #ff6b35;
```

**Opción B - Verde Médico:**
```css
--primary-color: #1b6b3e;
--secondary-color: #2d9e5f;
--accent-color: #f4a460;
```

**Opción C - Rojo Urgencia:**
```css
--primary-color: #c41e3a;
--secondary-color: #ff6b6b;
--accent-color: #ffd700;
```

### 4️⃣ Agregar/Cambiar Doctores

En `src/pages/doctores.html`, cada doctor es una tarjeta como esta:

```html
<div class="col-md-6 col-lg-4 mb-4">
  <div class="doctor-card">
    <div class="doctor-image">
      <i class="fas fa-user-doctor"></i>  <!-- Icono (opcional cambiar) -->
    </div>
    <div class="doctor-info">
      <h3>Dr. Nombre Completo</h3>
      <div class="doctor-specialty">Especialidad</div>
      <p class="doctor-bio">Biografía del doctor...</p>
      <div class="doctor-contact">
        <a href="tel:+1234567890" title="Llamar">
          <i class="fas fa-phone"></i>
        </a>
        <a href="mailto:email@marinelli.com" title="Email">
          <i class="fas fa-envelope"></i>
        </a>
        <a href="https://wa.me/1234567890" title="WhatsApp" target="_blank">
          <i class="fab fa-whatsapp"></i>
        </a>
      </div>
    </div>
  </div>
</div>
```

### 5️⃣ Agregar/Cambiar Servicios

En `src/pages/servicios.html` y `src/pages/index.html`:

```html
<div class="col-md-6 col-lg-4 mb-4">
  <div class="service-card">
    <div class="service-icon">
      <i class="fas fa-icono-aqui"></i>
    </div>
    <h3>Nombre del Servicio</h3>
    <p>Descripción breve del servicio...</p>
  </div>
</div>
```

**Iconos disponibles:** https://fontawesome.com/icons

### 6️⃣ Cambiar Especialidades

En `src/pages/especialidades.html`:

```html
<div class="col-md-6 col-lg-4 mb-4">
  <div class="department-card">
    <div class="department-icon">
      <i class="fas fa-icono"></i>
    </div>
    <h3>Nombre Especialidad</h3>
    <p>Descripción...</p>
    <small style="color: var(--secondary-color); font-weight: 600;">X Especialistas</small>
  </div>
</div>
```

### 7️⃣ Cambiar Testimonios

En `src/pages/testimonios.html`:

```html
<div class="col-md-6 col-lg-4 mb-4">
  <div class="testimonial-card">
    <div class="stars">
      <i class="fas fa-star"></i>
      <i class="fas fa-star"></i>
      <i class="fas fa-star"></i>
      <i class="fas fa-star"></i>
      <i class="fas fa-star"></i>
    </div>
    <p class="testimonial-text">"Testimonio aquí..."</p>
    <div class="testimonial-author">
      <div class="testimonial-avatar">XX</div>
      <div class="author-info">
        <h4>Nombre Paciente</h4>
        <p>Tipo de paciente</p>
      </div>
    </div>
  </div>
</div>
```

### 8️⃣ Cambiar Estadísticas (Hero)

En `src/pages/index.html`, busca la sección "Stats Section":

```html
<div class="col-md-3 col-6 mb-3 mb-md-0">
  <h3 style="font-size: 2.5rem; font-weight: 800;">15+</h3>
  <p>Años de Experiencia</p>
</div>
```

### 9️⃣ Agregar Fotos de Doctores

1. Coloca las fotos en `src/assets/img/doctors/`
2. En `doctores.html`, reemplaza el icono:

```html
<!-- De esto: -->
<div class="doctor-image">
  <i class="fas fa-user-doctor"></i>
</div>

<!-- A esto: -->
<div class="doctor-image" style="background-image: url('../assets/img/doctors/doctor1.jpg'); background-size: cover; background-position: center;">
</div>
```

### 🔟 Cambiar Horarios

Aparece en:
- `index.html` - Footer
- `servicios.html` - Sidebar
- `contacto.html` - Info section
- Todas las páginas en el footer

Busca: `Lun-Vie: 8:00 - 18:00` y reemplaza

## 🎯 CAMBIOS PRIORITARIOS (PRIMERO)

Si tienes poco tiempo, cambia solo estos:

1. ✅ Nombre de institución (Ctrl+H global)
2. ✅ Número de teléfono principal
3. ✅ Email principal
4. ✅ Dirección
5. ✅ Colores principales

## 🔄 MIGRACIÓN A PRODUCCIÓN

Cuando estés listo para publicar:

1. **Compra un dominio** (ej: institutomorinelli.com)
2. **Hosting** - Elige hosting estático (Netlify, Vercel, GitHub Pages)
3. **Sube los archivos** desde la carpeta `src/pages/`
4. **Configura email** - Para recibir mensajes de formularios
5. **SSL Certificate** - Para HTTPS (generalmente automático)

## 📦 ARCHIVOS CLAVE

```
src/
├── pages/
│   ├── index.html          ← Página de inicio
│   ├── servicios.html      ← Edita servicios aquí
│   ├── especialidades.html ← Edita especialidades
│   ├── doctores.html       ← Edita doctores
│   ├── testimonios.html    ← Edita testimonios
│   ├── contacto.html       ← Edita contacto
│   └── citas.html          ← Sistema de citas
├── assets/
│   ├── css/
│   │   └── main.css        ← ESTILOS Y COLORES AQUÍ
│   └── img/                ← Coloca imágenes aquí
└── js/
    └── main.js             ← Funcionalidad JavaScript
```

## 🎨 GUÍA DE ESTILOS

**Tipografía:**
- `font-weight: 800` - Títulos principales
- `font-weight: 700` - Subtítulos
- `font-weight: 600` - Texto destacado
- `font-weight: 500` - Normal importante
- Normal - Párrafos

**Espaciado:**
- Ancho máximo de contenedor: `container-lg`
- Padding secciones: `5rem 0`
- Margen bottom: `2rem`, `1rem`, `0.5rem`
- Gap (espacios entre items): `2rem`, `1rem`

**Sombras:**
- Ligera: `0 5px 20px rgba(0, 0, 0, 0.08)`
- Media: `0 10px 30px rgba(0, 0, 0, 0.1)`
- Fuerte: `0 15px 40px rgba(0, 0, 0, 0.15)`

## 🐛 SOLUCIÓN DE PROBLEMAS

**P: Las imágenes no cargan**
- R: Verifica la ruta relativa `../assets/img/nombre.jpg`

**P: Los estilos no se aplican**
- R: Borra caché del navegador (Ctrl+Shift+Del)

**P: El formulario no funciona**
- R: Requiere backend para procesar datos

**P: WhatsApp no abre**
- R: Verifica el número en `https://wa.me/`

## 💡 CONSEJOS PROFESIONALES

1. **Mantén consistencia** - Usa los mismos colores, fuentes y espaciado
2. **Contenido de calidad** - Fotos profesionales, textos bien escritos
3. **Actualiza regularmente** - Testimonios, doctores, noticias
4. **Mobile first** - Prueba siempre en móvil
5. **Seguridad** - HTTPS, validación de formularios
6. **SEO** - Usa meta descriptions y títulos descriptivos
7. **Accesibilidad** - Alt text en imágenes, contraste de colores

---

**¿Necesitas ayuda?** Contacta al equipo de desarrollo
