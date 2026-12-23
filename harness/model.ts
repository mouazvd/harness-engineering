import { config } from "dotenv";
import { createOpenAICompatible } from "@ai-sdk/openai-compatible";

// Imports run before the server's own config() call, and this provider reads
// its key right here, so .dev.vars has to be loaded first.
config({ path: ".dev.vars" });

const ionos = createOpenAICompatible({
  name: "ionos",
  baseURL: "https://openai.inference.de-txl.ionos.com/v1",
  apiKey: process.env.IONOS_API_TOKEN,
  includeUsage: true,
  supportsStructuredOutputs: true, // send the JSON schema, or the supervisor's plan comes back in the wrong shape
});

// The one place the model is configured.
// Qwen3.5 thinks before it answers by default.
export const model = ionos("Qwen/Qwen3.5-9B");
