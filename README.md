# CAMAROTA TURISMO — Single-Page Inmersive Experience

Landing page inmersiva de una sola sección continua para **CAMAROTA TURISMO**, marca de viajes grupales nacionales e internacionales para instituciones de danza y eventos.

## Identidad visual

- **Colores:** Azul Marino `#0D1B3D` y Dorado `#F5A623`
- **Tipografía:** Poppins

## Stack

- HTML puro
- **Tailwind CSS** (vía CDN) + `styles.css` para estilos avanzados
- **GSAP 3 + ScrollTrigger** (vía CDN) para las animaciones de scroll
- JavaScript nativo

## Mecánicas de movimiento implementadas

1. **Layout continuo (seamless):** todo el contenido vive en una capa `.content` con un gradiente de fondo fluido que transita entre intro → nosotros → destinos → tips sin cortes.
2. **Scroll horizontal con pin:** al llegar a *Destinos*, la sección se fija (`pin`) y las tarjetas se desplazan horizontalmente con el scroll (solo en desktop; en móvil pasa a scroll vertical natural).
3. **Parallax + máscaras `clip-path`:** las imágenes se revelan y se mueven a distinta velocidad que el texto.
4. **Staggered text reveal:** títulos divididos en palabras que emergen desde abajo con máscara (`overflow: hidden`).
5. **Scroll text-highlight:** en *Sobre nosotros* el texto se ilumina palabra por palabra sincronizado con el scroll (`scrub`).
6. **Tips con parallax asíncrono:** cada tarjeta flota a distinta velocidad (`data-float`).
7. **Footer revelado (sticky reveal):** el contenido se desliza hacia arriba dejando ver, debajo, el formulario de WhatsApp y los datos de contacto.
8. **Cursor custom (estilo OPUS):** punto + anillo con _smooth lag_ (lerp), `mix-blend-mode: difference`, y **efecto magnético** que atrae los elementos `.magnetic` hacia el cursor.

Incluye además: barra de progreso de scroll, navbar con blur, contadores animados, partículas interactivas en el hero y botón flotante de WhatsApp.

## Cómo usar

Servir la carpeta (recomendado para que GSAP y las imágenes carguen bien):

```bash
python -m http.server 5500
# abrir http://localhost:5500
```

Requiere conexión a internet (Tailwind, Poppins, Font Awesome y GSAP se cargan por CDN).

## Datos de la marca (ya cargados)

- **WhatsApp:** +54 9 3541 66-1426 → `WHATSAPP_NUMBER = "5493541661426"` en `script.js`
- **Email:** logisticadzm@gmail.com
- **Ubicación:** San Antonio de Arredondo, Córdoba, Argentina

## Accesibilidad

- Respeta `prefers-reduced-motion`: si el usuario lo activa (o si GSAP no carga), se usa un fallback con `IntersectionObserver` y se desactivan las animaciones pesadas.

## Estructura

```
CAMAROTA/
├── index.html   # estructura y contenido
├── styles.css   # estilos (cursor, gradientes, máscaras, footer reveal)
├── script.js    # GSAP ScrollTrigger + cursor magnético + WhatsApp
└── README.md
```
