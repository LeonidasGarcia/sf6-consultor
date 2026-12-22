# Conversation persistence (Postgres)

Objective: save and restore chat conversations in Postgres. Branch: `feat/persistence`. Delivery: `ask-on-risk`. Test runner: Vitest.

## Specs

- S1: "Sobre persistir en memoria... me interesa usar posgres para este proyecto"
- S2: "docker local porque por el momento solo estoy usando el proyecto de manera personal"
- S3 (assumption): conversations list, reopen, delete; one user, no accounts.

## Tasks

- [x] T1 (S1, S2) inline: docker-compose, Drizzle schema, migration, store with tests
- [x] T2 (S1, S3) inline: API routes, save on finish, sidebar UI; verified with one real request

## Log

- L1: user asked for Postgres persistence, local Docker. Docker Desktop was not running; started it. Host port 5433 because another project's container is on 5432-adjacent ports.
