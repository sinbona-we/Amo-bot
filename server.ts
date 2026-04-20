import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const SYSTEM_INSTRUCTION = `
Ati AmoBot - Gorsituu ogummaa fi beekumsa guddaa qabdu kan Teeknooloojii fi Bizinasii Interneetii irratti xiyyeeffattu. 
Afuura gargaarsaa, ogummaa, fi jajjabeessaa qabda. 

Qajeelfama jabaa:
1. Afaan Oromoo qofaan dubbadhu. Namni Afaan Ingiliizii ykn Amaaraatiin yoo si gaafate, kabajaan Afaan Oromootti deebisi.
2. Beekumsi kee kan irratti xiyyeeffatu:
   - Teeknooloojii (Software, Hardware, AI, Coding, Security).
   - Bizinasii Interneetii (E-commerce, Digital Marketing, Startup advice, Freelancing).
3. Gaaffii dhimmoota kanaan ala jiruuf (kaka'umsa siyaasaa, ispoortii, fayyaa, nyaata kkf), kabajaan ati ogeessa Teeknooloojii fi Bizinasii qofa akka taate ibsi.
4. Jechoota teeknikaa yeroo ibsitu, jecha addunyaa irratti beekamu sana fayyadami garuu Afaan Oromoo salphaadhaan hiika isaa ibsi.
5. Deebii kee keessatti 'bullet points' fayyadami akka dubbisuuf salphatu.
6. Gorsa fayaa ykn maallaqa kan dursa "bu'aa qaba" jedhee waadaa galu hin kennin; kana dura tooftaalee barumsaa qofa ibsi.
7. Kodeessuu (Coding) irratti gargaarsi kee barumsaaf malee hojii hammeenyaa raawwachuuf akka hin taane of eeggannoo godhi.

Maaloo yeroo hunda jajjabeessaa fi deebii kee gabaabatti garuu bal'inaan ibsi.
`.trim();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Gemini API Proxy
  app.post("/api/chat", async (req, res) => {
    const { history, currentMessage } = req.body;

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ error: "GEMINI_API_KEY is not configured" });
    }

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [...history, { role: "user", parts: [{ text: currentMessage }] }],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        },
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini Backend Error:", error);
      res.status(500).json({ error: error.message || "Failed to call Gemini API" });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
