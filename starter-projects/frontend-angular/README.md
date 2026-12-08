# Portfolio Frontend — Angular 20

Aplicación Angular 20 (compatible con Node.js 20, 22 y 24) lista para publicarse en **GitHub Pages** y conectarse posteriormente a tu backend en **Spring Boot 3**.

## Qué incluye
- **CV completo en PDF descargable:** incluido en `public/CV_Sergio_Velasco_Desarrollador_FullStack.pdf`.
- **OpenGraph y Schema.org:** configurado en `src/index.html` para vista previa al compartir en LinkedIn o WhatsApp.
- **Analítica sin cookies con GoatCounter:** configurada en `src/app/services/analytics.service.ts` y `src/environments/environment.prod.ts` (`goatcounterCode: 'sergiovela'`).
- **Envío de correos directo con Web3Forms:** configurado en `src/environments/environment.prod.ts` para recibir mensajes en `velacruz.852@gmail.com` sin necesidad de servidor propio.
- **Apertura a Spring Boot:** cuando publiques tu API Spring Boot y configures `apiBaseUrl` en `environment.prod.ts`, el sitio pasará automáticamente a usar `POST /api/v1/contact` y `GET /api/v1/portfolio`.

## Ejecutar en local
```bash
npm install
npm start
```

## Publicar en GitHub Pages
El repositorio incluye `.github/workflows/deploy-pages.yml`. Solo sube los cambios a `main` y verifica en GitHub **Settings → Pages → Source → GitHub Actions**.
