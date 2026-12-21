import { isStepCount, type LanguageModel, type ModelMessage, streamText } from "ai";
import type { Mechanics } from "../domain/mechanics.ts";
import { findPunishesTool } from "../tools/find-punishes.ts";
import { getCharacterTool } from "../tools/get-character.ts";
import { getMechanicTool } from "../tools/get-mechanic.ts";
import { type Dataset, getMoveTool } from "../tools/get-move.ts";
import { searchMovesTool } from "../tools/search-moves.ts";
import { SYSTEM_PROMPT } from "./prompt.ts";

export function answer(options: { model: LanguageModel; data: Dataset & { mechanics: Mechanics }; messages: ModelMessage[] }) {
  return streamText({
    model: options.model,
    instructions: SYSTEM_PROMPT,
    messages: options.messages,
    tools: {
      get_move: getMoveTool(options.data),
      search_moves: searchMovesTool(options.data),
      get_character: getCharacterTool(options.data),
      find_punishes: findPunishesTool(options.data),
      get_mechanic: getMechanicTool(options.data.mechanics),
    },
    // The model needs one step to ask for data and another to write the answer.
    stopWhen: isStepCount(5),
    onStepEnd: ({ toolCalls, toolResults }) => {
      for (const call of toolCalls) console.log(`[tool call] ${call.toolName} ${JSON.stringify(call.input)}`);
      for (const r of toolResults) console.log(`[tool result] ${r.toolName} ${JSON.stringify(r.output)}`);
    },
  });
}
