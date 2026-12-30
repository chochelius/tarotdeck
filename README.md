# TarotDeck

Tiradas de tarot personalizadas. Vite + vanilla JavaScript, sin frameworks, lightweight y funcional offline.

## Uso

```bash
npm install
npm run dev        # desarrollo
npm run build      # compila dist/ y actualiza el sitio estático en la raíz
npm run preview    # sirve el build
npm run deploy     # tests + build + push de dist/ a gh-pages (respaldo)
npm test           # tests del núcleo (node --test)
```

## Características

- **7 tiradas**: Carta del día, Tres cartas (3 variantes), Herradura, Cruz Celta, Relación, Decisión · Dos caminos y Rueda del año.
- **Mazo de 78 cartas** en español (22 Mayores + 56 Menores), con opción de usar solo Arcanos Mayores.
- **Cartas invertidas** opcionales y **cartas aclaratorias** por posición.
- **Interpretación local por reglas**: significado de carta + posición + tema (general/amor/trabajo/dinero/espiritualidad) + síntesis con palo dominante, proporción de Mayores y comparaciones clave entre posiciones.
- **Prompt para IA externa**: botón «Copiar prompt IA» genera un prompt completo (contexto, pregunta, cartas por posición con orientación y claves, aclaratorias e instrucciones de interpretación) listo para pegar en cualquier IA. Panel «Ver / editar prompt» para revisarlo o ajustarlo antes de copiar; funciona también sin HTTPS (fallback de portapapeles).
- **Cartas del día deterministas**: misma fecha + nombre → misma carta.
- **Diario** en localStorage: guarda, revisa, anota y elimina tiradas.
- **3 mazos a elegir**:
  - **SVG minimalista** por defecto (peso casi nulo, tradición Rider-Waite-Smith).
  - **Rider-Waite-Smith (1909)** (ilustraciones clásicas de dominio público en `public/cards/*.webp`, con lazy-load).
  - **Tarot de Marsella (Jean Dodal, 1701)** (ilustraciones históricas de dominio público en `public/cards-marseille/*.webp`, numeración VIII La Justicia / XI La Fuerza, nombres tradicionales y prompt IA adaptado a iconografía de Marsella + numerología de palos).

```bash
npm run fetch-cards      # descarga las imágenes que falten de ambos mazos desde Wikimedia Commons
npm run fetch-marseille  # descarga solo Tarot de Marsella → public/cards-marseille/*.webp
```

  Las imágenes se cargan con lazy-load solo al usar el mazo correspondiente; si falta alguna, la app cae automáticamente a las cartas SVG (conservando la tradición elegida).

## Despliegue en GitHub Pages

Sitio publicado: **https://chochelius.github.io/tarotdeck/**

El código fuente vive en `src/` (con plantilla de entrada `app.html`), y `npm run build` compila a `dist/` y sincroniza la versión estática (`index.html`, `assets/`, `cards/`, `cards-marseille/` y `.nojekyll`) directamente en la raíz de `main`:

```bash
npm run build
```

Al cambiar archivos en `src/`, ejecuta `npm run build` antes de hacer commit y push a `main`. En GitHub Pages el source apunta a la rama `main` (`/`). Opcionalmente, `npm run deploy` actualiza también la rama `gh-pages` como respaldo.

## Peso

Build medido: JS 21.0 KB + CSS 3.4 KB + HTML 0.8 KB gzip (≈25 KB total). Las 78 imágenes WebP suman 4.3 MB y solo se descargan (lazy-load) si el usuario activa las ilustraciones.