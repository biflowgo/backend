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

El proyecto aplica **Clean Architecture + DDD (Domain-Driven Design)**. El módulo `business` es la implementación de referencia; `category` y `product` siguen el mismo patrón a medida que se desarrollan.

### Flujo de una petición HTTP

```
Request → Controller → RequestMapper → Command → UseCase → Repository (interfaz)
                                                                ↓
Response ← ResponseMapper ← Entity ← Repository (implementación TypeORM)
```

### Capas por módulo

```
src/
├── business/          # Módulo de referencia (DDD completo)
│   ├── presentation/  # Controllers, DTOs, Mappers HTTP
│   ├── application/   # Use Cases, Commands, Exceptions
│   ├── domain/        # Entities, Repository (interfaz abstracta)
│   └── infrastructure/ # Implementación TypeORM, ORM Entity, Mapper
│
├── category/          # Scaffold (pendiente de implementar)
├── product/           # Scaffold (pendiente de implementar)
├── core/              # Módulos transversales (ej: generación de IDs)
└── shared/            # Guards, filtros, interceptores comunes
```

### Descripción de capas

| Capa | Responsabilidad |
|---|---|
| **Presentation** | Recibe peticiones HTTP, valida DTOs, mapea a Commands |
| **Application** | Orquesta los casos de uso, lanza excepciones de dominio |
| **Domain** | Entidades con lógica de negocio, interfaz del repositorio |
| **Infrastructure** | Implementación concreta del repositorio con TypeORM |

### Patrones aplicados

**Repository Pattern**
La capa de dominio define la interfaz abstracta del repositorio. La infraestructura provee la implementación concreta (PostgreSQL). Existe también una implementación in-memory para pruebas.

**Use Cases**
Cada operación de negocio tiene su propio caso de uso aislado (`CreateBusinessUseCase`, `GetBusinessUseCase`, `UpdateBusinessUseCase`, etc.).

**Command Pattern**
Objetos livianos que transportan datos del DTO hasta el caso de uso, sin exponer el dominio a la capa de presentación.

**Mapper Pattern**
Separación entre la representación interna (entidad de dominio) y la respuesta pública. Existen mappers diferenciados según el cliente:
- `BusinessWebappMapper` — respuesta para la web pública
- `BusinessBackofficeMapper` — respuesta para el panel de administración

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
| `category` | Scaffold | Pendiente |
| `product` | Scaffold | Pendiente |
| `core/id` | Completo | UUID generation |
| `shared` | Vacío | Pendiente |

---

## Scripts

```bash
npm run start:dev    # Desarrollo con watch
npm run build        # Compilar
npm run test         # Tests unitarios
npm run test:e2e     # Tests end-to-end
npm run lint         # Linter
```
