import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function checkModels() {
  try {
    const res = await ai.models.list();
    console.log("AVAILABLE MODELS 👇");
    console.log(res);
  } catch (error) {
    console.log("ERROR:", error);
  }
}

checkModels();