import { z } from "zod";

// Strict objects on purpose: a field added or removed upstream must fail loudly.
const text = z.string().nullable();
const num = z.number().nullable();
const frames = z.strictObject({ onBlock: num, onHit: num });
const localized = z.strictObject({ en: z.string(), ja: text });
const source = z.strictObject({ url: z.string(), license: z.string(), fetchedAt: z.string() });

export const moveSchema = z.strictObject({
  id: z.string(),
  characterId: z.string(),
  name: localized,
  input: z.strictObject({ numpad: z.string(), official: text }),
  aliases: z.array(z.string()),
  category: z.enum(["normal", "special", "super_art", "throw", "drive", "taunt"]),
  startup: num,
  active: z.string(),
  recovery: num,
  totalFrames: num,
  onBlock: num,
  onHit: num,
  onPunishCounter: num,
  onPerfectParry: num,
  damage: num,
  damageText: text,
  chipDamage: num,
  dmgScaling: text,
  hitstun: num,
  blockstun: num,
  hitstop: num,
  invuln: text,
  armor: text,
  airborne: text,
  cancel: z.array(z.string()),
  properties: z.array(z.string()),
  driveGauge: z.strictObject({ dealtOnHit: num, dealtOnBlock: num, gain: num }).nullable(),
  superGauge: z.strictObject({ onHit: num, onBlock: num }).nullable(),
  driveRushCancel: frames.nullable(),
  afterDriveRush: frames.nullable(),
  juggle: z.strictObject({ start: text, increase: text, limit: text }).nullable(),
  projectileSpeed: num,
  attackRange: num,
  pushback: z.strictObject({ onHit: z.string(), onBlock: z.string() }).nullable(),
  notes: z.strictObject({ en: z.string(), ja: text }).nullable(),
  source,
});

export const characterSchema = z.strictObject({
  id: z.string(),
  name: localized,
  aliases: z.array(z.string()),
  hp: z.number(),
  movement: z.strictObject({
    forwardWalkSpeed: z.string(),
    backwardWalkSpeed: z.string(),
    forwardDashFrames: z.number(),
    backwardDashFrames: z.number(),
    forwardDashDistance: z.string(),
    backwardDashDistance: z.string(),
    forwardJumpDistance: z.string(),
    backwardJumpDistance: z.string(),
    jumpApex: z.string(),
    throwRange: z.string(),
    throwHurtbox: z.string(),
    driveRush: z.strictObject({ min: z.string(), block: z.string(), max: z.string() }),
    jump: z
      .strictObject({
        startup: z.number(),
        airborne: z.number(),
        landing: z.number(),
        total: z.number(),
        text: z.string(),
      })
      .nullable(),
  }),
  moves: z.array(moveSchema),
  source,
});

export type Move = z.infer<typeof moveSchema>;
export type Character = z.infer<typeof characterSchema>;
