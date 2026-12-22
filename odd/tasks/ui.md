# Chat interface (post v1)

Objective: a more engaging interface and rendered Markdown. Branch: `feat/ui`. Delivery: `ask-on-risk`. Test runner: Vitest (`npm test`).

## Specs

- S1: "el modelo responde en markdown pero la interfaz no traduce dicho markdown! Utiliza alguna libreria para markdown, no lo crees tu"
- S2: "Creo que necesito un incentivo mejor para utilizar la app en la parte de la interfaz de usuario. Actualmente es un chat super simple con una interfaz no tan llamativa."
- S3: Model output is untrusted: it must never render raw HTML or script links (assumption).
- S4: A saturated model (503) is explained and can be retried (agreed earlier: "Si" to the friendlier message).

## Tasks

- [x] T1 (S1, S3) inline: Markdown component with tests
- [x] T2 (S4) inline: friendly error message and retry button (folded into T3; the route cannot tell a 503 apart, so one message)
- [x] T3 (S2) inline: new chat interface, checked in the browser

## Log

- L1: the user's request quoted in S1 and S2.
