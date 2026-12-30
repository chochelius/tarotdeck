# TarotDeck

Tiradas de tarot personalizadas. Vite + vanilla JavaScript, sin frameworks, lightweight y funcional offline.

## Uso

```bash
npm install
npm run dev        # desarrollo
npm run build      # producción (dist/)
npm run preview    # sirve el build
npm run deploy     # tests + build + push directo a gh-pages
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

El código fuente vive en `main` y el build compilado (`dist/`) se publica directamente en la rama `gh-pages` ejecutando:

```bash
npm run deploy
```

Ese comando corre `npm test`, compila `dist/` con `base: './'` (relativo, así que el sitio funciona bajo el subpath del repo sin configuración extra; en desarrollo se mantiene `/` y `server.host: true`), añade `.nojekyll` y hace push directo a `origin/gh-pages`. En GitHub Pages el source apunta a la rama `gh-pages` (`/`). También se conserva `.github/workflows/deploy.yml` para disparo manual (`workflow_dispatch`) si se vuelve al modo «GitHub Actions».

## Peso

Build medido: JS 21.0 KB + CSS 3.4 KB + HTML 0.8 KB gzip (≈25 KB total). Las 78 imágenes WebP suman 4.3 MB y solo se descargan (lazy-load) si el usuario activa las ilustraciones.