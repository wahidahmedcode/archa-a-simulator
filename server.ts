import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini API client on server-side
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // Rebalance Analysis Endpoint
  app.post("/api/rebalance", async (req, res) => {
    try {
      const { sliders, totalYield, risk, liquidity, netIncome, taxLiability, leverage } = req.body;

      if (!sliders) {
        return res.status(400).json({ error: "Sliders data is required" });
      }

      const prompt = `You are the elite AI wealth engine for AETERNA, an exclusive digital asset and avant-garde architecture holdings manager.
The investor is currently simulating a capital rebalancing within "The Obsidian Portfolio".

Allocation Weights:
- Asset Alpha (The Obsidian Prism): ${sliders.val1}%
- Asset Beta (Digital Twin 08): ${sliders.val2}%
- Asset Gamma (Azure Monolith): ${sliders.val3}%

Current Simulated Metrics:
- Projected Annual Yield: ${totalYield}%
- Risk Volatility: ${risk}
- Liquidity Score: ${liquidity}/100
- Net Operating Income: $${netIncome.toLocaleString()}
- Tax Liability: $${taxLiability.toLocaleString()}
- Leverage Ratio: ${leverage}%

Generate an elite, high-end, sophisticated analytical commentary of this rebalancing scenario.
Keep the style ultra-professional, deeply technical, architectural, and authoritative, matching a prestige investment brand.
Structure the response as a clean JSON object with the following properties:
{
  "executiveSummary": "1-2 sentence high-level assessment of this specific allocation",
  "matrixFlowDescription": "Explanation of how the Capital Shift Matrix routes capital between the Prism, Digital Twin, and Monolith based on these percentages",
  "impactBreakdown": "Deep assessment of the Yield, Risk, and Liquidity trade-offs of this specific combination",
  "strategicRecomendation": "Specific elite tactical advice for future optimization (e.g., locking weights or asset rotation)"
}
Return only the raw JSON object, without any Markdown code blocks or wrapping.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      const textOutput = response.text ? response.text.trim() : "{}";
      let analysis;
      try {
        analysis = JSON.parse(textOutput);
      } catch (parseErr) {
        // Fallback if parsing fails or responds with codeblocks
        const cleanedText = textOutput.replace(/```json/gi, "").replace(/```/g, "").trim();
        analysis = JSON.parse(cleanedText);
      }

      res.json({ success: true, analysis });
    } catch (error: any) {
      console.error("Gemini rebalance analysis failed:", error);
      res.status(500).json({ success: false, error: error.message || "Failed to generate AI rebalance analysis" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
