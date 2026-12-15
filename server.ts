import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, ImageTask, ThinkingLevel } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === "production";

const VALID_ASPECT_RATIOS = new Set(["1:1", "4:3", "3:4", "16:9", "9:16"]);

function createImageBetaClient(apiKey: string) {
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      apiVersion: "v1beta",
      timeout: 300_000,
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function classifyGeminiError(err: unknown): { status: number; message: string; code: string } {
  const raw = err instanceof Error ? err.message : String(err);
  const upper = raw.toUpperCase();

  if (upper.includes("PERMISSION_DENIED") || upper.includes("API_KEY_INVALID") || upper.includes("403")) {
    return {
      status: 403,
      code: "API_KEY_ERROR",
      message:
        "The Gemini API key could not be authorized for Nano Banana 3. Please check or select a billing-enabled API key in Settings > Secrets.",
    };
  }
  if (upper.includes("RESOURCE_EXHAUSTED") || upper.includes("429") || upper.includes("QUOTA")) {
    return {
      status: 429,
      code: "QUOTA_EXCEEDED",
      message:
        "Nano Banana 3 requires a billing-enabled Gemini API key with available quota. Please select a paid API key in Settings > Secrets.",
    };
  }
  if (upper.includes("NOT_FOUND") || upper.includes("404")) {
    return {
      status: 404,
      code: "MODEL_UNAVAILABLE",
      message:
        "The layered SVG generation model is currently unavailable for this API key. Please check Settings > Secrets.",
    };
  }
  return {
    status: 502,
    code: "GENERATION_FAILED",
    message: raw || "Unable to generate layered SVG right now. Please try again.",
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "2mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({
      ok: true,
      hasApiKey: Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim().length > 0),
    });
  });

  app.post("/api/layers/generate", async (req, res) => {
    const promptInput = typeof req.body?.prompt === "string" ? req.body.prompt.trim() : "";
    const requestedRatio = typeof req.body?.aspectRatio === "string" ? req.body.aspectRatio : "4:3";
    const aspectRatio = VALID_ASPECT_RATIOS.has(requestedRatio) ? requestedRatio : "4:3";

    if (!promptInput) {
      res.status(400).json({
        error: "Please describe the beauty studio graphic or card you would like to generate.",
        code: "INVALID_PROMPT",
      });
      return;
    }

    if (promptInput.length > 600) {
      res.status(400).json({
        error: "Prompt must be 600 characters or fewer.",
        code: "PROMPT_TOO_LONG",
      });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      res.status(400).json({
        error:
          "A billing-enabled Gemini API key is required for Nano Banana 3 layered SVG generation. You can attach one in Settings > Secrets, or customize the starter studio templates below.",
        code: "MISSING_API_KEY",
      });
      return;
    }

    const styledPrompt = [
      `Design a refined editorial layered vector graphic for "Glow & Grace Beauty Studio".`,
      `Brand palette: Warm Cream (#F7F1EA), Soft White (#FFFFFF), Pale Blush (#F0DEDE), Dusty Rose (#C58F91), Muted Mauve (#8B626C), Deep Charcoal (#292526).`,
      `Organize artwork cleanly into semantic <g> layers (background, botanical accents, frame, typography) with crisp editable <text> elements.`,
      `User request: ${promptInput}`,
    ].join(" ");

    try {
      const imageBetaAi = createImageBetaClient(apiKey);
      const response = await imageBetaAi.models.generateContent({
        model: "gemini-nano-banana-3",
        contents: {
          parts: [{ text: styledPrompt }],
        },
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.MEDIUM },
          imageConfig: {
            task: ImageTask.SVG_LAYERING,
            aspectRatio,
          },
        },
      });

      let svgMarkup = "";
      let previewDataUrl: string | null = null;
      const notes: string[] = [];

      const parts = response.candidates?.[0]?.content?.parts ?? [];
      for (const part of parts) {
        if (part.thought) continue;
        if (part.inlineData?.data) {
          const mime = part.inlineData.mimeType ?? "";
          if (mime === "image/svg+xml") {
            svgMarkup = Buffer.from(part.inlineData.data, "base64").toString("utf-8");
          } else if (mime.startsWith("image/")) {
            previewDataUrl = `data:${mime};base64,${part.inlineData.data}`;
          }
        } else if (part.text) {
          notes.push(part.text);
        }
      }

      if (!svgMarkup) {
        res.status(502).json({
          error:
            "Nano Banana 3 did not return an editable SVG layer payload for this prompt. Try describing a clear layout with text and shapes.",
          code: "EMPTY_SVG",
          previewDataUrl,
        });
        return;
      }

      res.json({
        svg: svgMarkup,
        previewDataUrl,
        notes: notes.join("\n").trim(),
      });
    } catch (err) {
      const classified = classifyGeminiError(err);
      res.status(classified.status).json({
        error: classified.message,
        code: classified.code,
      });
    }
  });

  if (isProduction) {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  } else {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);

    app.get("*", async (req, res, next) => {
      try {
        const templatePath = path.resolve(__dirname, "index.html");
        const rawHtml = fs.readFileSync(templatePath, "utf-8");
        const html = await vite.transformIndexHtml(req.originalUrl, rawHtml);
        res.status(200).set({ "Content-Type": "text/html" }).end(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Glow & Grace Beauty Studio server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
