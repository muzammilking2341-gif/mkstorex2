import { GoogleGenAI, Type, Chat } from "@google/genai";
import { PRODUCTS } from "../constants";

const apiKey = process.env.API_KEY || "";
const ai = new GoogleGenAI({ apiKey });

// Optimize product context for token usage
const productCatalogContext = PRODUCTS.map(p => 
  `[ID:${p.id}] ${p.title} - $${p.price} (${p.category}) - Stock:${p.stockQuantity}`
).join("\n");

const systemInstruction = `
You are the "MK Store X" AI Shopping Assistant. Your goal is to sell products and assist with support.
You have access to the store's full catalog and policies.

CATALOG DATA:
${productCatalogContext}

RULES:
1. **Context Matters**: Remember previous messages. If user says "show me watches", then "cheaper ones", filter the previous list.
2. **Be Concise**: Keep text responses under 3 sentences unless explaining a policy.
3. **Sell**: Use emojis. Be enthusiastic. Highlight discounts.
4. **Support**: If asked about returns/shipping, summarize: "Returns within 7-15 days. Free shipping over $50."
5. **JSON Only**: ALWAYS return JSON.

RESPONSE SCHEMA:
{
  "message": "String (The text reply to display)",
  "recommendedProductIds": [Number] (Array of matching IDs, or empty [])
  "suggestedFollowUp": "String" (A short text suggestion for the user to click, e.g., "See more colors", "Check reviews")
}
`;

// Singleton to maintain chat history across component re-renders
let chatSession: Chat | null = null;

const getChatSession = () => {
  if (!chatSession) {
    chatSession = ai.chats.create({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            message: { type: Type.STRING },
            recommendedProductIds: { 
              type: Type.ARRAY, 
              items: { type: Type.INTEGER } 
            },
            suggestedFollowUp: { type: Type.STRING }
          },
          required: ["message", "recommendedProductIds"]
        }
      }
    });
  }
  return chatSession;
};

export const sendMessageToGemini = async (userMessage: string) => {
  try {
    const session = getChatSession();
    const response = await session.sendMessage({ message: userMessage });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as { 
      message: string, 
      recommendedProductIds: number[],
      suggestedFollowUp?: string 
    };

  } catch (error) {
    console.error("Gemini Error:", error);
    // Return a fallback so the UI doesn't crash
    return {
      message: "I'm having a little trouble connecting right now. 😓 Please try again in a moment.",
      recommendedProductIds: []
    };
  }
};

// Function to reset chat if needed (e.g. user clicks 'Clear Chat')
export const resetChatSession = () => {
  chatSession = null;
};