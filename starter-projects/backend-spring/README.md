# Portfolio API — Spring Boot 3 (Java 21)

Backend REST listo para ejecutar y conectar con el frontend en Angular 19.

## Requisitos
- Java 21+
- Maven 3.9+ (o IDE IntelliJ / VS Code con soporte Maven)

## Ejecutar en local
```bash
mvn spring-boot:run
```

El servidor iniciará en `http://localhost:8080`.

## Endpoints disponibles
- `GET http://localhost:8080/api/v1/health`
- `GET http://localhost:8080/api/v1/portfolio?lang=es`
- `GET http://localhost:8080/api/v1/portfolio?lang=en`
- `POST http://localhost:8080/api/v1/contact`
