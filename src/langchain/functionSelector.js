// src/helpers/functionSelector.js
import { functionRegistry } from "./functionRegistry.js";

export function chooseFunction(userInput) {
  const lower = userInput.toLowerCase();
  let bestMatch = null;
  let highestScore = 0;

  for (const [name, fn] of Object.entries(functionRegistry)) {
    const score = fn.examples.filter((ex) => lower.includes(ex.split(" ")[0])).length;
    if (score > highestScore) {
      bestMatch = fn;
      highestScore = score;
    }
  }

  return bestMatch;
}
