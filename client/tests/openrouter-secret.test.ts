import { describe, expect, it } from "vitest";

describe("OpenRouter configuration", () => {
  it("accepts the configured API key", async () => {
    const key = process.env.VITE_OPENROUTER_API_KEY;
    expect(key, "VITE_OPENROUTER_API_KEY must be configured").toBeTruthy();

    const response = await fetch("https://openrouter.ai/api/v1/models", {
      headers: { Authorization: `Bearer ${key}` },
    });

    expect(response.ok, `OpenRouter returned ${response.status}`).toBe(true);
  }, 15000);
});
