import { OpenRouter } from "@openrouter/sdk";
import type { ChatGenerationParams } from "@openrouter/sdk/esm/models";
import env from "../../env";
env
const client = new OpenRouter({
  apiKey: env?.OPENROUTER_API_KEY || "",
  userAgent: "build-in-public v1.0.0",
})


let cachedFreeModels: string[] | null = null;

async function freeModelsLoader(): Promise<string[]> {

  if (cachedFreeModels) {
    return cachedFreeModels;
  }

  const freeModels: string[] = [];
  const models = await client.models.list();

  models.data.forEach(model => {
    if (model.id.includes('free')) {
      // Exclude the model in the process.env variable to avoid duplicates
      // Make the process.env variable model the default one or the first choice
      freeModels.push(model.id);
      if (model.id === env?.OPENROUTER_DEFAULT_MODEL) {
        freeModels.unshift(model.id);
      }

    }
  });

  const defaultModel = env?.OPENROUTER_DEFAULT_MODEL;
  if (defaultModel && freeModels.includes(defaultModel)) {
    freeModels.splice(freeModels.indexOf(defaultModel), 1); // Remove from current position
    freeModels.unshift(defaultModel); // Place at the front
  }

  return freeModels;
}


async function openRouterClient({ messages, stream = false }: ChatGenerationParams) {

  const response = await client.chat.send({
    models: await freeModelsLoader(),
    messages,
    stream,
  });
  return response;
}

export { openRouterClient, freeModelsLoader, client };

export default openRouterClient;
