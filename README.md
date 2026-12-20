# Biflow Backend

Plataforma de e-commerce para ayudar a pequeños negocios con su presencia en línea.

## Prerequisitos

- Node 24 y pnpm 11 (las versiones de la imagen Docker)
- NestJS 11
- PostgreSQL

## Instalación y configuración

```bash
git clone <repo-url>
pnpm install
```

Crea un archivo `.env` en la raíz con las variables:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USER=
DB_PASSWORD=
DB_NAME=
```

```bash
pnpm run start:dev
```

---

## Docker

El `Dockerfile` tiene dos destinos: `development`, con recarga automática, y `production`, el que se construye por defecto. Las credenciales se pasan al ejecutar; `.env` no se copia a la imagen.

### Local

Usa el PostgreSQL que corre en tu máquina y recarga al editar `src/`:

```bash
docker build --target development -t biflow-backend:dev .
docker run --rm -it --init -p 3000:3000 --env-file .env \
  -e DB_HOST=host.docker.internal --add-host=host.docker.internal:host-gateway \
  -v "$PWD/src:/app/src" biflow-backend:dev
```

Si cambian las dependencias, vuelve a construir la imagen.

### Producción

Crea `.env.production` con las mismas variables que `.env`, sin comillas en los valores. Ejecuta las migraciones antes de levantar cada versión nueva:

```bash
docker build -t biflow-backend .
docker run --rm --env-file .env.production biflow-backend \
  node node_modules/typeorm/cli.js migration:run -d dist/database/data-source.js
docker run -d --init -p 3000:3000 --env-file .env.production biflow-backend
```

---

## Migraciones

En local, `synchronize` ajusta las tablas al arrancar. Con `NODE_ENV=production` está desactivado y el esquema solo cambia con migraciones, así que cada cambio en una entidad ORM necesita la suya.

Para generarla, usa una base auxiliar que solo tenga las migraciones aplicadas. En tu base local no habría diferencias, porque `synchronize` ya aplicó el cambio.

```bash
# Una sola vez: crear en PostgreSQL la base biflow_migrations
DB_NAME=biflow_migrations pnpm run migration:run
DB_NAME=biflow_migrations pnpm run migration:generate src/database/migrations/NombreDelCambio
```

Revisa el SQL generado antes de subirlo: renombrar una columna puede generarse como borrar y crear, con pérdida de datos. `migration:revert` deshace la última migración.

Si una base ya tiene las tablas creadas por `synchronize`, la migración inicial fallará. Comprueba que el esquema coincide y regístrala una sola vez sin ejecutarla, agregando `--fake` a `migration:run`.

---

## Arquitectura

El proyecto aplica **Clean Architecture + DDD (Domain-Driven Design)**. El módulo `business` es la implementación de referencia; `category` y `product` siguen el mismo patrón.

### Flujo de una petición HTTP

```
Request → Controller → UseCase → Repository (interfaz)
                                     ↓
Response ← ResponseMapper ← Entity ← Repository (implementación TypeORM)
```

### Capas por módulo

```
src/
├── business/          # Módulo de referencia (DDD completo)
│   ├── presentation/  # Controllers, DTOs, Mappers HTTP
│   ├── application/   # Use Cases, Finder, Exceptions
│   ├── domain/        # Entities, Repository (interfaz abstracta)
│   └── infrastructure/ # Implementación TypeORM, ORM Entity, Mapper
│
├── category/          # Categorías de cada negocio
├── product/           # Productos de cada negocio
├── database/          # Conexión y migraciones de TypeORM
├── core/              # Infraestructura transversal (generación de IDs, filtros globales)
└── shared/            # Piezas reutilizables sin dependencias de NestJS (estado, utilidades)
```

### Descripción de capas

| Capa | Responsabilidad |
|---|---|
| **Presentation** | Recibe peticiones HTTP, valida DTOs, invoca los casos de uso |
| **Application** | Orquesta los casos de uso, lanza excepciones de dominio |
| **Domain** | Entidades con lógica de negocio, interfaz del repositorio |
| **Infrastructure** | Implementación concreta del repositorio con TypeORM |

### Patrones aplicados

**Repository Pattern**
La capa de dominio define la interfaz abstracta del repositorio. La infraestructura provee la implementación concreta (PostgreSQL). Existe también una implementación in-memory para pruebas.

**Use Cases**
Cada operación de negocio tiene su propio caso de uso aislado (`CreateBusinessUseCase`, `GetBusinessUseCase`, `UpdateBusinessUseCase`, etc.).

**Mapper Pattern**
Separación entre la representación interna (entidad de dominio) y la respuesta pública. Existen mappers diferenciados según el cliente:
- `BusinessWebappMapper` — respuesta para la web pública
- `BusinessBackofficeMapper` — respuesta para el panel de administración

**Estado y eliminación lógica**
Todos los recursos tienen `status` (`ACTIVE`, `INACTIVE` o `DELETED`) y `deletedAt`.
- Se crean como `ACTIVE`. `PATCH` solo permite cambiar entre `ACTIVE` e `INACTIVE`.
- `DELETE` marca el registro como `DELETED` y guarda la fecha en `deletedAt`; la fila se conserva.
- Los registros eliminados no aparecen en las consultas y responden 404.
- Eliminar un negocio o una categoría no modifica los registros que dependen de ellos.

**Dependency Injection**
NestJS gestiona todas las dependencias mediante su sistema de módulos. Los repositorios se inyectan a través de su clase abstracta (inversión de dependencias).

---

## Stack

| Tecnología | Uso |
|---|---|
| NestJS 11 | Framework principal |
| TypeORM 0.3 | ORM |
| PostgreSQL | Base de datos |
| class-validator | Validación de DTOs |
| uuid | Generación de IDs |
| TypeScript (ES2023) | Lenguaje con strict mode |

---

## Estado de los módulos

| Módulo | Estado | Patrón |
|---|---|---|
| `business` | Completo | DDD + Clean Architecture |
| `category` | Completo | DDD + Clean Architecture |
| `product` | Completo | DDD + Clean Architecture |
| `core/id` | Completo | UUID generation |
| `core/filters` | Completo | Convierte las entidades no encontradas en 404 |
| `database` | Completo | Conexión y migraciones |
| `shared` | Completo | Estado de los registros y utilidades |

---

## Scripts

```bash
pnpm run start:dev    # Desarrollo con watch
pnpm run build        # Compilar
pnpm run test         # Tests unitarios
pnpm run test:e2e     # Tests end-to-end
pnpm run lint         # Linter
```
