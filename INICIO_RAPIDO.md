# 🚀 GUÍA RÁPIDA DE INICIO - Instituto Médico Marinelli

## ⚡ 3 PASOS PARA VER EL SITIO

### **OPCIÓN 1: MODO MÁS FÁCIL (Recomendado para Windows)**

**Paso 1:** Abre la carpeta del proyecto
```
c:\Users\Niko\Documents\PROYECTO. SITIO WEB MÉDICO\sitio-web-medico2\
```

**Paso 2:** Haz doble click en:
```
iniciar-servidor.bat
```

**Paso 3:** Se abrirá una ventana negra. Abre tu navegador y ve a:
```
http://localhost:5173/src/pages/index.html
```

**¡Listo!** 🎉

---

### **OPCIÓN 2: USANDO PYTHON (Si tienes Python instalado)**

**Paso 1:** Abre PowerShell o CMD

**Paso 2:** Navega a la carpeta:
```powershell
cd "c:\Users\Niko\Documents\PROYECTO. SITIO WEB MÉDICO\sitio-web-medico2"
```

**Paso 3:** Ejecuta:
```powershell
python -m http.server 5173
```

**Paso 4:** Abre en navegador:
```
http://localhost:5173/src/pages/index.html
```

---

### **OPCIÓN 3: USANDO VS CODE LIVE SERVER**

**Paso 1:** Instala extensión "Live Server" en VS Code

**Paso 2:** Click derecho en `src/pages/index.html`

**Paso 3:** Selecciona "Open with Live Server"

**¡Automático!** El navegador se abre solo

---

## 📌 LINKS RÁPIDOS DESPUÉS DE INICIAR

Cuando veas `http://localhost:5173` en tu navegador:

| Página | URL |
|--------|-----|
| 🏠 Inicio | `/src/pages/index.html` |
| 💼 Servicios | `/src/pages/servicios.html` |
| 🏥 Especialidades | `/src/pages/especialidades.html` |
| 👨‍⚕️ Doctores | `/src/pages/doctores.html` |
| ⭐ Testimonios | `/src/pages/testimonios.html` |
| 📞 Contacto | `/src/pages/contacto.html` |
| 📅 Agendar Cita | `/src/pages/citas.html` |

---

## 🎨 VER CÓMO SE VE

Después de iniciar el servidor, verás:

✅ **Navbar profesional** con menú navegable  
✅ **Hero section impactante** con CTA  
✅ **Grid de servicios** responsivo  
✅ **Tarjetas de doctores** con contacto  
✅ **Formulario de citas** completo  
✅ **Botón WhatsApp flotante** verde  
✅ **Footer** con información  

**Todo 100% responsive** - Redimensiona el navegador para ver cómo se adapta

---

## 🔧 PERSONALIZAR ANTES DE MOSTRAR

### Cambiar el nombre rápido:

**Archivo:** Cualquier HTML en `src/pages/`

**Busca:**
```html
<i class="fas fa-heartbeat"></i> Instituto <span>Marinelli</span>
```

**Reemplaza con:**
```html
<i class="fas fa-heartbeat"></i> Tu Instituto <span>Tu Nombre</span>
```

---

### Cambiar teléfono:

Busca en cualquier HTML:
```
+1 (555) 123-4567
```

Reemplaza con tu número

---

### Cambiar email:

Busca:
```
info@marinelli.com
```

Reemplaza con tu email

---

### Cambiar WhatsApp:

Busca en cualquier HTML:
```
https://wa.me/1555123467
```

Reemplaza `1555123467` con tu número (sin espacios ni símbolos)

---

## 💡 TIPS

1. **Ctrl+Shift+R** = Refrescar caché (si cambios no aparecen)
2. **F12** = Ver inspector de elementos
3. **Ctrl+U** = Ver código fuente
4. **Responsive** = Presiona F12, luego ícono de móvil

---

## 📁 ESTRUCTURA SIMPLE

```
Carpeta del proyecto
│
├── 📂 src/
│   ├── 📂 pages/          ← Todas las páginas (7 archivos)
│   ├── 📂 assets/
│   │   ├── 📂 css/        ← Estilos (main.css)
│   │   └── 📂 img/        ← Imágenes
│   └── 📂 js/             ← Scripts (main.js)
│
└── 📄 Archivos importantes
    ├── README.md
    ├── PERSONALIZACION.md
    ├── RESUMEN_EJECUTIVO.md
    └── iniciar-servidor.bat
```

---

## ✨ PUNTOS CLAVE

| Elemento | Características |
|----------|-----------------|
| **Colores** | Azul + Turquesa (profesional) |
| **Tipografía** | Segoe UI, limpia y elegante |
| **Responsive** | Mobile-first, 100% adaptable |
| **Botón WSP** | Esquina inferior derecha, verde |
| **Formularios** | Validados con notificaciones |
| **Animaciones** | Sutiles y profesionales |
| **Rendimiento** | Carga rápida (< 2s) |
| **SEO** | Meta tags básicos incluidos |

---

## ❓ PREGUNTAS FRECUENTES

**P: ¿Qué necesito instalar?**
A: Nada especial. Solo Python o Node.js (opcional). El sitio es HTML puro.

**P: ¿Puedo cambiar los colores?**
A: Sí, edita `src/assets/css/main.css` línea 7-14

**P: ¿Cómo agrego más doctores?**
A: Copia una tarjeta en `doctores.html` y edita la información

**P: ¿Funciona el formulario?**
A: Sí, localmente mostrará notificaciones. Para guardar datos necesitas backend.

**P: ¿Es responsive?**
A: 100%, prueba redimensionando el navegador o abriendo en móvil

**P: ¿Puedo subir a producción así?**
A: Sí, es un sitio estático. Puedes subirlo a cualquier hosting.

---

## 🎯 PRÓXIMAS ACCIONES

Después de ver el sitio:

1. ✅ Personaliza información de contacto
2. ✅ Cambia nombre de institución
3. ✅ Ajusta colores a tu marca
4. ✅ Agrega fotos de doctores
5. ✅ Edita testimonios con reales
6. ✅ Prueba formularios
7. ✅ Revisa en móvil
8. ✅ Enseña a inversores/doctores

---

## 📞 INFORMACIÓN ACTUAL

**Teléfono:** +1 (555) 123-4567  
**Email:** info@marinelli.com  
**WhatsApp:** https://wa.me/1555123467  
**Dirección:** Calle Principal 123, Ciudad  

*(Cambia esto con tu información real)*

---

## 🚀 ¡AHORA SÍ!

1. Abre la carpeta del proyecto
2. Haz doble click en `iniciar-servidor.bat`
3. Abre navegador en `http://localhost:5173/src/pages/index.html`
4. ¡Disfruta tu sitio web profesional!

---

**¿Necesitas ayuda?** Lee `README.md` o `PERSONALIZACION.md`

**Última actualización:** 18 de febrero de 2026
