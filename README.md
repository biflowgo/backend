# Biflow Backend

Plataforma de e-commerce para ayudar a pequeños negocios con su presencia en línea.

## Prerequisitos

- Node 20 o superior
- NestJS 11
- PostgreSQL

## Instalación y configuración

```bash
git clone <repo-url>
npm install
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
npm run start:dev
```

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
| `shared` | Completo | Estado de los registros y utilidades |

---

## Scripts

```bash
npm run start:dev    # Desarrollo con watch
npm run build        # Compilar
npm run test         # Tests unitarios
npm run test:e2e     # Tests end-to-end
npm run lint         # Linter
```
