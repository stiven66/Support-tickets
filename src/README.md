# Support Tickets API

API de ejemplo en NestJS para gestionar usuarios, técnicos, clientes, categorías y tickets de soporte. Incluye TypeORM, PostgreSQL, autenticación JWT y documentación con Swagger. El proyecto incluye un seeder que popula datos iniciales al iniciar la aplicación.

## Características
- NestJS + TypeORM (Postgres)
- Autenticación con JWT
- Seeder automático (Admin, Cliente, Categorías, Técnicos, Clientes)
- Documentación y pruebas con Swagger
- Opcional: usar SQLite para desarrollo sin Postgres

## Requisitos
- Node.js >= 18
- npm
- PostgreSQL (o Docker) o alternativa SQLite
- (Opcional) Docker + docker-compose

## Instalación
1. Clona el repositorio y entra al directorio:
```bash
git clone <repo-url> .
cd support-tickets-api