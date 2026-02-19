# Instituto Médico Marinelli - Sitio Web Profesional

## Descripción

Sitio web profesional y responsive para el Instituto Médico Marinelli, un centro médico de atención integral con múltiples especialidades y servicios de calidad superior.

## 🎨 Características

✅ **Diseño Profesional y Moderno**
- Interfaz limpia y moderna con gradientes y animaciones
- Paleta de colores profesional (azul y turquesa)
- Tipografía elegante y legible

✅ **Completamente Responsive**
- Se adapta perfectamente a dispositivos móviles, tablets y desktop
- Navbar colapsable en móvil
- Optimizado para todas las resoluciones

✅ **Múltiples Secciones**
- **Inicio**: Hero section impactante con CTA
- **Servicios**: 6 servicios médicos especializados
- **Especialidades**: 9 departamentos médicos
- **Nuestros Doctores**: 6 profesionales certificados
- **Testimonios**: 9 opiniones de pacientes
- **Contacto**: Formulario de contacto + ubicación
- **Agendar Cita**: Sistema completo de citas

✅ **Elementos Interactivos**
- Botón flotante de WhatsApp (esquina inferior derecha)
- Botón "Ir arriba" automático
- Animaciones al hacer scroll
- Formularios validados
- Navegación suave

✅ **Bootstrap 5 + Font Awesome**
- Framework moderno y confiable
- Iconos profesionales
- Componentes reutilizables

## 📁 Estructura del Proyecto

```
sitio-web-medico2/
├── index.html                 # Página principal
├── src/
│   ├── pages/                 # Todas las páginas HTML
│   │   ├── index.html
│   │   ├── servicios.html
│   │   ├── especialidades.html
│   │   ├── doctores.html
│   │   ├── testimonios.html
│   │   ├── contacto.html
│   │   └── citas.html
│   ├── assets/
│   │   ├── css/
│   │   │   └── main.css       # Estilos principales
│   │   └── img/               # Imágenes (agregar si es necesario)
│   └── js/
│       └── main.js            # Scripts JavaScript
└── README.md                  # Este archivo
```

## 🚀 Cómo Ejecutar el Sitio

### Opción 1: Python (Recomendado)

```bash
cd c:\Users\Niko\Documents\PROYECTO. SITIO WEB MÉDICO\sitio-web-medico2
python -m http.server 5173
```

Luego abre en el navegador: `http://localhost:5173/src/pages/index.html`

### Opción 2: Node.js (con http-server)

```bash
npm install -g http-server
http-server . -p 5173
```

Luego abre: `http://localhost:5173/src/pages/index.html`

### Opción 3: VS Code Live Server

1. Instala la extensión "Live Server" en VS Code
2. Click derecho en cualquier archivo HTML
3. Selecciona "Open with Live Server"

### Opción 4: Directamente en el Navegador

Abre cualquier archivo HTML con doble click (funciona pero sin validaciones completas)

## 🎯 Páginas Incluidas

### 1. **Inicio** (index.html)
- Hero section con CTA prominente
- Sección de estadísticas
- Grid de 6 servicios principales
- Sección "¿Por qué elegirnos?"
- CTA final para agendar cita

### 2. **Servicios** (servicios.html)
- Descripción detallada de 6 servicios
- Listado de características por servicio
- Sidebar con información de contacto
- Botones para agendar cita

### 3. **Especialidades** (especialidades.html)
- Grid de 9 especialidades médicas
- Información del número de especialistas
- Descripción breve de cada especialidad

### 4. **Nuestros Doctores** (doctores.html)
- Cards de 6 médicos con información
- Contacto directo (teléfono, email, WhatsApp)
- Datos profesionales y experiencia

### 5. **Testimonios** (testimonios.html)
- 9 testimonios de pacientes reales
- Sistema de calificación con estrellas
- Información de pacientes (nombre, especialidad)

### 6. **Contacto** (contacto.html)
- Formulario de contacto completo
- Información de contacto (dirección, teléfono, email)
- Mapa interactivo (Google Maps)
- Sección de preguntas frecuentes

### 7. **Agendar Cita** (citas.html)
- Formulario completo de citas
- Selección de especialidad y doctor
- Selector de fecha y hora
- Validaciones en tiempo real
- Instrucciones importantes

## 🎨 Personalización

### Cambiar Colores
Edita las variables de CSS en `src/assets/css/main.css`:

```css
:root {
  --primary-color: #0d6efd;        /* Azul principal */
  --secondary-color: #00a8cc;       /* Turquesa */
  --accent-color: #ff6b6b;          /* Rojo acento */
  --dark-color: #1a1a1a;            /* Oscuro */
  --light-color: #f8f9fa;           /* Claro */
  --text-color: #333333;            /* Texto */
}
```

### Cambiar Información de Contacto
Busca y actualiza los siguientes valores en todos los archivos:

- **Teléfono**: `+1 (555) 123-4567`
- **Email**: `info@marinelli.com`
- **Dirección**: `Calle Principal 123, Ciudad`
- **WhatsApp**: `https://wa.me/1555123467`

### Agregar Imagenes
1. Coloca imágenes en `src/assets/img/`
2. Referencia con: `../assets/img/nombre-imagen.jpg`

## 🔧 Tecnologías Utilizadas

- **HTML5**: Marcado semántico
- **CSS3**: Estilos modernos, gradientes, animaciones
- **Bootstrap 5**: Framework responsivo
- **JavaScript Vanilla**: Interactividad sin dependencias
- **Font Awesome 6**: Iconografía profesional

## 📱 Compatibilidad

- ✅ Chrome (últimas versiones)
- ✅ Firefox (últimas versiones)
- ✅ Safari (últimas versiones)
- ✅ Edge (últimas versiones)
- ✅ Dispositivos móviles (iOS y Android)

## ⚙️ Funcionalidades JavaScript

1. **Navbar activo**: Marca el enlace activo según la página
2. **Animaciones al scroll**: Cards se animan cuando entran en vista
3. **Validación de formularios**: Valida datos antes de enviar
4. **Notificaciones**: Muestra mensajes de éxito/error
5. **Scroll suave**: Navegación con scroll fluido
6. **Año dinámico**: Actualiza automáticamente el año en el footer

## 🔐 Formularios

### Formulario de Contacto
- Validación de campos requeridos
- Validación de email
- Notificación de envío exitoso

### Formulario de Citas
- Validación completa de datos
- Fecha no puede ser en el pasado
- Selección de especialidad y doctor
- Hora de cita predefinida

## 📞 Información de Contacto (Editable)

```
Instituto Médico Marinelli
Teléfono: +1 (555) 123-4567
Emergencias: +1 (555) 987-6543
Email: info@marinelli.com
WhatsApp: https://wa.me/1555123467

Horarios:
Lunes a Viernes: 8:00 - 18:00
Sábados: 9:00 - 14:00
Domingos: Cerrado
Emergencias: 24/7
```

## 🚀 Próximos Pasos (Futuro)

1. **Backend con Node.js/Express**: Para procesamiento de formularios
2. **Base de datos**: Para almacenar citas y pacientes
3. **Autenticación**: Sistema de login para pacientes
4. **Panel administrativo**: Para gestionar citas y doctores
5. **Email automático**: Confirmación de citas por email
6. **Integración con Google Calendar**: Sincronización de citas

## 📝 Notas

- El sitio está completamente funcional como MVP estático
- Los formularios muestran notificaciones pero aún no guardan datos (requiere backend)
- El botón de WhatsApp abre el chat directo
- El mapa es interactivo y editable

## ✅ Checklist de Profesionalismo

- ✅ Diseño limpio y moderno
- ✅ Tipografía profesional
- ✅ Paleta de colores consistente
- ✅ Responsive en todos los dispositivos
- ✅ Animaciones sutiles y profesionales
- ✅ Iconografía de calidad
- ✅ Navegación intuitiva
- ✅ CTA claros y prominentes
- ✅ Información de contacto destacada
- ✅ Botón de WhatsApp flotante
- ✅ Footer con información completa
- ✅ Formularios funcionales
- ✅ Validaciones en cliente
- ✅ Loading states
- ✅ Mensaje de éxito después de enviar

## 📄 Licencia

Este proyecto es propiedad del Instituto Médico Marinelli. Todos los derechos reservados © 2026.

---

**Última actualización**: 18 de febrero de 2026

Para más información o soporte, contacta a: info@marinelli.com
