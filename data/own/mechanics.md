# Mecánicas de Street Fighter 6

> La aplicación lee este archivo: cada sección `##` es un tema.
> Recopilado el 20 de diciembre de 2026, con palabras propias. **⚠** señala lo que tiene una sola fuente débil o fuentes que se contradicen: compruébalo en el juego.
> Las cifras entre corchetes indican la fuente; la clave está al final.

## Medidor de Drive

- Son **6 barras** y empiezan llenas en cada ronda. [N, F, W]
- Recuperan medidor: el paso del tiempo, avanzar (caminando o saltando) y conectar ataques. [N, F, W]
- El Perfect Parry da 1 barra [N]. Escapar de un agarre da 0,5 barras. [D, J]
- Se pierde al bloquear ataques (la cantidad depende de cada uno). [N]
- Se pierde al recibir un Super Art: nivel 1, 0,5 barras; nivel 2, 1; nivel 3, 1,5. [N]
- Recibir un Drive Impact o un Punish Counter quita 1 barra. ⚠ [N]

| Acción | Coste en barras | Fuente |
|---|---|---|
| Drive Parry | 0,5 al activarlo, más mientras se mantiene | [D, N, W] |
| Drive Impact | 1 | [D, N] |
| Drive Rush desde parry | 1,5 en total (0,5 del parry más 1) | [J, D, N] |
| Overdrive | 2 | [N, F, W] |
| Drive Reversal | 2 | [D, N] |
| Drive Rush cancelando un normal | 3 | [D, N] |

## Burnout

- Ocurre al vaciar el medidor. No puedes usar técnicas de Drive, y los especiales no tienen versión Overdrive. [C, N, F]
- Cada ataque que bloqueas en Burnout le da al rival **+4 frames** extra de ventaja. [N, F, W]
- Bloquear especiales y Super Arts hace daño por bloqueo (chip), que puede matarte. [F, W] ⚠ La cifra del 25 % del daño viene de una sola fuente. [W]
- Si un Drive Impact te estampa contra la pared en Burnout, quedas aturdido (stun). [N, F, W]
- El medidor se sigue recargando y sales de Burnout cuando se llena; bloquear y atacar lo aceleran. [C, F]
- La duración es **variable** según lo que haga cada jugador; sin hacer nada son **20 segundos**. [J]

## Drive Impact

- Comando: **HP+HK**. [D, F]
- Cuesta 1 barra, sale en 26 frames y es -3 en bloqueo. [D, N]
- Absorbe 2 golpes; el tercero lo rompe. [N] Puede ser agarrado. [F]
- En la esquina estampa al rival contra la pared, tanto si golpea como si lo bloquea. [N, F]
- Si absorbe un golpe o entra como Punish Counter, el rival se desploma y queda abierto a un combo. [N, F]
- Parche del 17 de diciembre de 2026: hacerle parry ya no congela la pantalla y da menos medidor. ⚠ [WD]

## Drive Parry y Perfect Parry

- Comando: **MP+MK**. [D, F]
- ⚠ Para el Perfect Parry, [N] indica que desde la temporada 3 hace falta además una dirección (atrás para golpes altos y medios, abajo-atrás para bajos).
- Es Perfect Parry si activas el parry en los primeros 2 frames del ataque. [N, F, W]
- Tras un Perfect Parry, el castigo hace **50 % de daño**, y la ganancia de Drive también se reduce. [D, N, F]
- Si te agarran durante un parry, es un Punish Counter y no puedes escapar del agarre. [N, F]

## Drive Rush

- Comando: **adelante, adelante** tras un normal cancelable, o **MP+MK**. Desde un parry: adelante, adelante. [D, F, N]
- Da **+4 frames** de ventaja al siguiente ataque normal. [D, F, W]
- Desde un parry cuesta 1,5 barras en total; cancelando un normal, 3. [J, D, N]

## Movimientos Overdrive

- Se hacen con el comando del especial y **dos botones** del mismo tipo. [C, N, F]
- Cuestan 2 barras. Si tienes menos, puedes usarlos y entras en Burnout. [N, F]

## Drive Reversal

- Comando: **adelante + HP+HK** mientras bloqueas o haces parry [F]; también al levantarte. [D]
- Cuesta 2 barras. [D, N]
- Sale en 20 frames (18 al levantarte), es invencible y es -6 en bloqueo. [D, J]
- El daño que hace es recuperable. [D, N]

## Medidor de Super Art

- Hasta 3 barras; lo que no gastas pasa a la siguiente ronda. [C]
- Hay Super Arts de nivel 1, 2 y 3, que gastan 1, 2 y 3 barras. [N, F]
- **Critical Art:** con el 25 % de vida o menos, el nivel 3 se convierte en Critical Art y hace más daño. [N, F]

## Agarres

- Comando: **LP+LK**. Salen en 5 frames. [D, F]
- Para escapar, pulsa el agarre en los primeros 9 frames después de que el rival lo haga. [N]
- No puedes escapar si te agarran durante un Drive Parry o su recuperación. [F]
- Como Punish Counter hacen el 170 % del daño, derriban con fuerza y no permiten rodar hacia atrás. [N, F]

## Counter y Punish Counter

| | Cuándo ocurre | Bonificación | Fuente |
|---|---|---|---|
| Counter Hit | Golpeas mientras el rival está preparando su ataque (startup) | +2 frames y 120 % de daño | [N] |
| Punish Counter | Golpeas mientras el rival se está recuperando de su ataque | +4 frames, 120 % de daño y le quita medidor de Drive | [N, F] |

## Fuentes

- **J**: confirmado por el autor del proyecto como jugador (21 de diciembre de 2026).
- **C**: extractos de páginas oficiales de Capcom ([Fighting Ground](https://www.streetfighter.com/6/mode/fightingground), [manual](https://game.capcom.com/manual/SF6/en/ps5/page/3/3)), vistos a través de un buscador.
- **D**: las notas y cifras de `data/upstream/` (SuperCombo, CC-BY-SA-4.0). Anteriores al parche del 17 de diciembre.
- **N**: [resumen de especificaciones, parche 28/05/2026](https://note.com/mochimochi_sf/n/n08a56f1b4f06) (en japonés).
- **F**: [Fighting Game Guide](https://fightinggameguide.com/sf6.html) (sin fecha; puede ser antigua).
- **W**: [Whiff Mania, medidor de Drive](https://whiffmania.com/blog/street-fighter-6-drive-gauge-explained-drive-rush-parry-impact-burnout/) (cifras de guías de 2023).
- **WD**: [Whiff Mania, parche del 17/12/2026](https://whiffmania.com/blog/street-fighter-6-december-17-patch-drive-impact-perfect-parry-changes/).
