# Backend SGCE (Caso práctico)

Este backend implementa la API REST del **Sistema de Gestión de Canchas y Eventos Comunitarios**.

- Capas: rutas → controladores → modelos → capa de datos (memoria simulando PostgreSQL).
- Entidades: `User`, `Space`, `Reservation`, `Incident`.
- Roles: `CIUDADANO`, `ADMIN`, `RESPONSABLE`.
- Autenticación mediante JWT.
- Validaciones con `express-validator`.
- Seguridad básica con `helmet` y manejo centralizado de errores.

Lee también `../docs/ARQUITECTURA_BACKEND.md` y `../docs/SEGURIDAD_Y_REFLEXION.md`.
