import { client, freeModelsLoader } from "../config/openRouter";
import type { ChatGenerationParams } from "@openrouter/sdk/esm/models";
import twitterClient from "../config/twitter";
import AppError from "@/errors/appError";
import type { ApiResponseError } from "twitter-api-v2";
import { error } from "console";
class TwitterService {
  private commitAnalysis: any;
  private openRouterClient = client

  constructor(commitAnalysis: any) {
    this.commitAnalysis = commitAnalysis;

  }

  buildPrompt(commitAnalysis: any, { characterLimit = 240 } = {}) {
    const { summary, fileAnalysis, technicalInsights } = commitAnalysis;


    return `You are a developer sharing coding progress on Twitter. Create a concise, engaging tweet about these code changes.
    
      COMMIT: "${summary.commitMessage}"
    
      CHANGES:
      - File types: ${summary.fileTypes.join(', ')}
      - ${summary.totalFiles} files changed (+${summary.linesAdded} -${summary.linesDeleted})
      
      - Key changes: ${summary.mainChanges.slice(0, 3).join('; ')}
      1. Is under ${characterLimit} characters
      Create a tweet that:
      3. Uses emojis sparingly
      2. Highlights the main accomplishment
      5. Appeals to developers
      4. Sounds natural and enthusiastic

      
      Return only the tweet text, no explanations.`;
  }

  async generateCommitSummary(commitAnalysis: any, { maxTokens = 150, temperature = 0.7, stream = false }: Partial<ChatGenerationParams>) {
    const prompt = this.buildPrompt(commitAnalysis);

    try {
      const response = await client.chat.send({
        models: await freeModelsLoader(),
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ],
        maxTokens,
        temperature,
        stream
      });



    } catch (error) {
      if (error instanceof AppError) {
        throw new AppError(`Failed to generate summary: ${error?.message}`, 500);
      }
    }
  }

  async tweetSummary(summary: string) {

    try {
      const response = await twitterClient.v2.tweet(summary);

      // How to handle Twitter API errors
      if ('errors' in response) {

        throw new AppError(`${response.errors}`, 500);
      }

      response.errors && console.error('Twitter API Error:', response.errors);

    } catch (error) {

      if (error instanceof AppError) {
        throw error;
      }

      if ((error as ApiResponseError).data) {
        const apiError = error as ApiResponseError;
        console.error('Twitter API Error:', apiError.data);
        throw new AppError(`Twitter API Error: ${JSON.stringify(apiError.data)}`, 500);
      }

    }

    // Integrate with Twitter API to post the tweet 
    // Placeholder for actual Twitter API integration
  }



}


export { TwitterService }

export default TwitterService;
