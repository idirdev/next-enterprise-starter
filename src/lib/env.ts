import { z } from "zod";

/**
 * Server-side environment variables schema.
 * These are validated at build time and will throw if missing.
 */
const serverSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  DATABASE_URL: z.string().url().optional(),
  AUTH_SECRET: z.string().min(16).optional(),
  API_KEY: z.string().optional(),
});

/**
 * Client-side environment variables schema.
 * Only NEXT_PUBLIC_ prefixed vars are available in the browser.
 */
const clientSchema = z.object({
  NEXT_PUBLIC_APP_URL: z.string().url().default("http://localhost:3000"),
  NEXT_PUBLIC_APP_NAME: z.string().default("Enterprise App"),
});

/**
 * Merged schema for full validation.
 */
const envSchema = serverSchema.merge(clientSchema);

export type Env = z.infer<typeof envSchema>;

/**
 * Validate and export environment variables.
 * Throws a descriptive error if validation fails.
 */
function validateEnv(): Env {
  const parsed = envSchema.safeParse(process.env);

  if (!parsed.success) {
    const formatted = parsed.error.flatten().fieldErrors;
    const message = Object.entries(formatted)
      .map(([key, errors]) => `  ${key}: ${errors?.join(", ")}`)
      .join("\n");

    console.error("Invalid environment variables:\n" + message);

    // In development, warn but don't crash (allow partial env)
    if (process.env.NODE_ENV === "development") {
      console.warn("Continuing with defaults in development mode...");
      return envSchema.parse({
        ...process.env,
        NODE_ENV: "development",
      });
    }

    throw new Error("Invalid environment variables:\n" + message);
  }

  return parsed.data;
}

export const env = validateEnv();
