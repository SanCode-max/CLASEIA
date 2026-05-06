import { defineConfig, loadEnv } from "vite";

const DEFAULT_GEMINI_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const apiUrl =
    env.GEMINI_API_URL && env.GEMINI_API_URL.trim() !== ""
      ? env.GEMINI_API_URL.trim()
      : DEFAULT_GEMINI_URL;

  return {
    define: {
      __GEMINI_API_KEY__: JSON.stringify(env.GEMINI_API_KEY ?? ""),
      __GEMINI_API_URL__: JSON.stringify(apiUrl),
    },
  };
});
