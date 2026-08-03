# PORTAFOLIO FOTOGRÁFICO | PRESENTACIÓN EDITORIAL MAREVA
Un proyecto web de alto rendimiento, diseño vanguardista inspirado en collages físicos de galería y cero dependencias de frameworks externos. Desarrollado nativamente en **HTML5**, **CSS3** y **JavaScript Moderno**.

---

## 1. Estructura del Proyecto
```
/Users/aaroncarvajal/proyecto personal mareva/
│
├── index.html        # Estructura semántica, SEO y enlaces de fuentes
├── css/
│   └── styles.css    # Sistema de diseño en CSS3 puro (Grid asimétrico, transiciones, responsive)
├── js/
│   └── app.js        # Lógida de generación automática y visor Lightbox táctil/teclado
├── images/           # Almacenamiento local de tus fotografías (.JPG / .PNG)
└── README.md         # Esta guía técnica
```

---

## 2. Cómo Ejecutar el Proyecto
Al no contar con pesadas dependencias ni pasos de compilación (sin Node.js ni bundlers innecesarios), puedes previsualizar tu portafolio de dos formas inmediatas:

* **Opción A (Directo):** Simplemente haz doble clic en el archivo `index.html` para abrirlo en tu navegador favorito (Chrome, Safari, Firefox).
* **Opción B (Servidor Local Ligero):** Desde tu terminal, dentro de esta carpeta, ejecuta:
  ```bash
  python3 -m http.server 8000
  ```
  Luego accede en tu navegador a `http://localhost:8000/`.

---

## 3. ¿Dónde y Cómo Agregar o Cambiar las Fotografías?
Para agregar nuevas fotos o modificar títulos y categorías **NO tienes que editar código HTML innecesario**. Todo está automatizado a través de JavaScript.

1. Coloca tu nuevo archivo de fotografía dentro de la carpeta `images/` de este proyecto (ej. `images/nueva-foto.JPG`).
2. Abre el archivo **`js/app.js`** en cualquier editor de texto o IDE.
3. En la parte superior verás una sección claramente señalizada como **`CONFIGURACIÓN DE FOTOGRAFÍAS`**:
   ```javascript
   const photos = [
     { 
       src: "images/ea712036-a2a5-47bb-932c-d542881019bd.JPG", 
       title: "El Instante en Suspenso", 
       category: "Retrato Editorial", 
       size: "col-span-7" 
     },
     // ... ¡Agrega, borra o reordena los elementos de esta lista a tu gusto!
   ];
   ```
4. **Guarda el archivo** y recarga tu navegador. El collage, los números de índice y el visor Lightbox se actualizarán automáticamente.

### Opciones de Proporciones para `size`:
* `"col-span-7"`: Tarjeta grande, apaisada/majestuosa (7 columnas).
* `"col-span-5"`: Tarjeta vertical con desfase hacia abajo para efecto de revista física (5 columnas).
* `"col-span-8"`: Fotografía panorámica extra ancha (8 columnas).
* `"col-span-4"`: Retrato íntimo vertical (4 columnas).
* `"col-span-6"`: Fotografía equilibrada de mitad de pantalla (6 columnas).

---

## 4. Características Tecnológicas & UX
* **Cero Modificación de Originales:** Tus fotos físicas en `images/` permanecen 100% intactas. El recorte y encuadre se realiza mediante hardware-accelerated CSS (`object-fit: cover`).
* **Lightbox Inmersivo & Accesible:** Soporta navegación por teclado (**Flechas ← →**, tecla **Escape** para cerrar) y gestos de **Swipe táctil** en teléfonos móviles.
* **Diseño Responsive Proporcional:** En computadoras de escritorio luce como un collage amplio y artístico; en tablets se reduce a un esquema equilibrado, y en smartphones se reordena a una columna vertical fluida de lectura suave.
