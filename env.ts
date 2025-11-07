import z from 'zod';
import { config } from 'dotenv';
import AppError from '@/errors/appError';

// Load environment variables
config();




export const EnvSchema = z.object({
  PORT: z.string().optional().default('3000'),
  GITHUB_TOKEN: z.string().min(1, 'GITHUB_TOKEN is required'),
  OPENROUTER_API_KEY: z.string().min(1, 'OPENROUTER_API_KEY is required'),
  OPENROUTER_DEFAULT_MODEL: z.string().min(1).default('nvidia/nemotron-nano-12b-v2-vl:free'),
  TWITTER_BEARER_TOKEN: z.string().min(1, 'TWITTER_BEARER_TOKEN is required'),
  TWITTER_ACCESS_TOKEN: z.string().min(1, 'TWITTER_ACCESS_TOKEN is required'),
  TWITTER_ACCESS_TOKEN_SECRET: z.string().min(1, 'TWITTER_ACCESS_TOKEN_SECRET is required'),
  TWITTER_API_KEY: z.string().min(1, 'TWITTER_API_KEY is required'),
  TWITTER_API_KEY_SECRET: z.string().min(1, 'TWITTER_API_KEY_SECRET is required'),
})


type Env = z.infer<typeof EnvSchema>


let env: Env | undefined;


try {

  if (!env) {
    env = EnvSchema.parse(process.env);
  }
} catch (error) {

  if (error instanceof z.ZodError) {

    const message = error.issues.map((e) => `Env var ${e.path.join('.')} - ${e.message}`).join('\n');

    throw new AppError(`Environment validation error:\n${message}`, 500);

  }
}

export { env }

export default env



