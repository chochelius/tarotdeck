# TarotDeck

Tiradas de tarot personalizadas. Vite + vanilla JavaScript, sin frameworks, lightweight y funcional offline.

## Uso

```bash
npm install
npm run dev        # desarrollo
npm run build      # producción (dist/)
npm run preview    # sirve el build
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
- **Cartas SVG estilizadas** por defecto (peso casi nulo). Ilustraciones clásicas Rider-Waite-Smith (dominio público, 1909) opcionales:

```bash
npm run fetch-cards   # descarga 78 imágenes de Wikimedia Commons → public/cards/*.webp
```

  Con el toggle «Ilustraciones clásicas» activo se cargan con lazy-load; si faltan, la app usa las SVG.

## Despliegue en GitHub Pages

Sitio publicado: **https://chochelius.github.io/tarotdeck/**

Cada push a `main` dispara `.github/workflows/deploy.yml`: `npm ci` → tests → build → publicación con `actions/deploy-pages`. El build usa `base: './'` (relativo), así que el sitio funciona bajo el subpath del repo sin configuración extra; en desarrollo se mantiene `/` y el acceso LAN (`server.host: true`).

Requisitos en GitHub (ya configurados): repo público y Pages con source «GitHub Actions».

## Peso

Build medido: JS 21.0 KB + CSS 3.4 KB + HTML 0.8 KB gzip (≈25 KB total). Las 78 imágenes WebP suman 4.3 MB y solo se descargan (lazy-load) si el usuario activa las ilustraciones.