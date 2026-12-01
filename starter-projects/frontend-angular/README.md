# Portfolio Frontend — Angular 20

Aplicación Angular 20 (compatible con Node.js 20, 22 y 24) lista para publicarse en **GitHub Pages** desde ya y conectarse posteriormente a tu backend en **Spring Boot 3**.

## Cómo funciona hoy
- **En producción (GitHub Pages):** usa `src/environments/environment.prod.ts` (`apiBaseUrl: ''`), mostrando automáticamente todo tu CV desde `src/app/data/portfolio.fallback.ts` y abriendo el cliente de correo en el formulario de contacto.
- **En local con Spring Boot:** usa `src/environments/environment.ts` (`http://localhost:8080/api/v1`) y sincroniza los datos desde Spring cuando el servidor Java está encendido.
- **Cuando publiques Spring Boot:** solo coloca la URL HTTPS de tu API en `src/environments/environment.prod.ts`.

## Ejecutar en local
```bash
npm install
npm start
```

## Publicar en GitHub Pages
El repositorio incluye `.github/workflows/deploy-pages.yml`. Solo entra en GitHub a **Settings → Pages → Source** y selecciona **GitHub Actions**.
