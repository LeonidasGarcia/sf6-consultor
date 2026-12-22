# SF6 Consultor

Proyecto personal de aprendizaje: haz preguntas en lenguaje natural sobre frame data y mecánicas de Street Fighter 6, y recibe respuestas basadas en el conjunto de datos del propio proyecto.

**Estado:** versión 1 completa. El chat responde preguntas sobre movimientos concretos, filtros de movimientos, datos de personajes, candidatos de castigo y mecánicas generales, y cuenta con evaluaciones contra el modelo real.

## Documentos

Los documentos de `docs/` están en inglés.

| Documento | Qué contiene |
|-----------|--------------|
| [Decisiones](docs/decisions.md) | Objetivo, arquitectura, stack, modelo e idioma |
| [Alcance](docs/scope.md) | Qué incluye y qué deja fuera la versión 1 |
| [Datos](docs/data.md) | Origen de los datos, cobertura verificada, huecos y licencia |
| [Plan](docs/plan.md) | Estructura propuesta, herramientas y pasos de construcción |
| [Validación](docs/validation.md) | Qué se comprueba en los datos y qué no |

## Puesta en marcha

Instala las dependencias con `npm install` y añade a `.env` (nunca se versiona):

```
GOOGLE_GENERATIVE_AI_API_KEY=   # obligatoria, de Google AI Studio
LLM_MODEL=                      # opcional, por defecto gemini-3.5-flash-lite
LANGFUSE_PUBLIC_KEY=            # opcional, activa las trazas
LANGFUSE_SECRET_KEY=
LANGFUSE_BASE_URL=              # región de tu proyecto de Langfuse
```

Las conversaciones se guardan en Postgres. Con Docker en marcha, levanta la base de datos y crea las tablas (solo la primera vez):

```bash
npm run db:up
npm run db:migrate
```

Usa `postgres://sf6:sf6@localhost:5433/sf6` por defecto (ver `docker-compose.yml`); define `DATABASE_URL` para usar otra.

Después ejecuta `npm run dev` y abre http://localhost:3000. Las llamadas a herramientas se imprimen en la terminal.

## Actualizar los datos

`npm run data:import` descarga los datos de [sf6-sensei](https://github.com/RyoSogawa/sf6-sensei), los valida y solo entonces los guarda. El commit se toma, en este orden, del argumento (`npm run data:import -- <commit>`), de `SF6_DATA_COMMIT` en `.env` o de `data/upstream/SOURCE.json`. Después ejecuta `npm test`.

## Apodos

Añade tu propia jerga en `data/own/aliases.json` y ejecuta `npm test`: fallará si un apodo apunta a un personaje o un comando que no existe.

## Evaluaciones

`npm run evals` envía cada caso de `evals/cases.json` al modelo real e informa de cuántas respuestas son correctas; `npm run evals -- <id>` ejecuta solo uno. Cada caso consume al menos dos peticiones de tu cuota. Con las claves de Langfuse, los casos se sincronizan con el dataset `sf6-consultor` y se registran como un experimento.

## Atribución de los datos

El frame data de `data/upstream/` se copia sin modificaciones de [sf6-sensei](https://github.com/RyoSogawa/sf6-sensei), que lo obtiene de la [wiki SuperCombo](https://wiki.supercombo.gg/w/Street_Fighter_6). Tiene licencia [CC-BY-SA-4.0](https://creativecommons.org/licenses/by-sa/4.0/); consulta `data/upstream/NOTICE` y `data/upstream/LICENSE`. Street Fighter es una marca registrada de Capcom. Este es un proyecto de fans no oficial.
