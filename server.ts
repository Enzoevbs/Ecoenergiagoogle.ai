import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API endpoint for Gemini Chatbot (EcoEnergia Assistant)
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
        // Friendly local response if GEMINI_API_KEY is not configured
        return res.json({
          reply: getLocalEcoBotResponse(message),
        });
      }

      const { GoogleGenAI } = await import("@google/genai");
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const systemInstruction = `Você é a "EcoBot", a assistente virtual inteligente e amigável do aplicativo Ecoenergia!
Seu objetivo é ajudar os usuários a reduzirem o consumo de energia elétrica, economizarem na conta de luz, aprenderem sobre energia renovável (solar, eólica), dicas de sustentabilidade e utilização das ferramentas do app Ecoenergia (Calculadora, Quizzes, Recompensas e Ranking).
Responda em português do Brasil de forma clara, motivadora e concisa, utilizando emojis ecológicos.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: [
          { role: "user", parts: [{ text: `${systemInstruction}\n\nHistórico:\n${JSON.stringify(history || [])}\n\nUsuário: ${message}` }] }
        ]
      });

      const replyText = response.text || "Desculpe, não consegui processar sua dúvida sobre energia no momento. Tente novamente!";
      return res.json({ reply: replyText });
    } catch (error: any) {
      console.error("Erro na API de Chatbot:", error);
      return res.json({
        reply: getLocalEcoBotResponse(req.body?.message || ""),
      });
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
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Ecoenergia Server running on http://localhost:${PORT}`);
  });
}

function getLocalEcoBotResponse(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes("calculadora") || lower.includes("calcular") || lower.includes("conta")) {
    return "💡 Dica da EcoBot: Na nossa **Calculadora de Uso de Energia**, você pode selecionar seus eletrodomésticos (chuveiro, ar condicionado, geladeira) e ver exatamente o consumo estimado em R$ por mês e em kWh!";
  }
  if (lower.includes("recompensa") || lower.includes("pontos") || lower.includes("desconto")) {
    return "🎁 Dica de Recompensas: Ao economizar energia e participar dos Quizzes no menu **Diversão**, você ganha EcoPoints! Eles podem ser trocados por até 10% de desconto na sua conta de luz ou mudas de árvores!";
  }
  if (lower.includes("ranking") || lower.includes("lugar") || lower.includes("posição")) {
    return "🏆 No **Ranking Geral**, os usuários que mais economizam energia na comunidade sobem no pódio! Fique em 1º lugar para ganhar selos exclusivos e prêmios mensais.";
  }
  if (lower.includes("ar condicionado") || lower.includes("chuveiro") || lower.includes("geladeira")) {
    return "⚡ Dica de Economia: O chuveiro elétrico e o ar-condicionado costumam ser os maiores vilões da conta! Mantenha o ar em 23°C e reduza os banhos para 5 minutos para economizar até 30% no mês.";
  }
  return "🌱 Olá! Eu sou a **EcoBot**! Como posso ajudar você a economizar energia e cuidar do meio ambiente hoje? Você pode me perguntar sobre dicas de economia, como usar a Calculadora ou como trocar seus pontos por prêmios!";
}

startServer();
