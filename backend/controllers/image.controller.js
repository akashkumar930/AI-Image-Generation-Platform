import { GoogleGenAI } from "@google/genai";
import { Image } from "../models/image.model.js";
import saveImage from "../lib/cdn.js";

let genai = null;

const getGenAI = () => {
  if (!genai) {
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "<add_your_api_key>") {
      throw new Error("GEMINI_API_KEY is not configured. Please add it to your .env file.");
    }
    genai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }
  return genai;
};

export const getAllImages = async (req, res) => {
  try {
    const userId = req.userId;
    if (!userId) {
      return res.status(401).json({ success: false, message: "Please login again" });
    }
    const images = await Image.find({ userId }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: images, message: "Images fetched successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: `Error fetching images: ${error.message}` });
  }
};

export const generateImages = async (req, res) => {
  try {
    const { prompt } = req.body;
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({ success: false, message: "Please login again" });
    }
    if (!prompt?.trim()) {
      return res.status(400).json({ success: false, message: "Prompt is required" });
    }

    const response = await getGenAI().models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: prompt.trim(),
    });

    const imageParts = response?.candidates[0]?.content?.parts;
    const inlineData = imageParts?.find((part) => part?.inlineData?.data);
    if (!inlineData) {
      return res.status(500).json({ success: false, message: "Failed to generate image" });
    }

    const buffer = Buffer.from(inlineData.inlineData.data, "base64");
    const savedImage = await saveImage(buffer);

    const image = {
      userId,
      prompt: prompt.trim(),
      alt: prompt.trim().slice(0, 15),
      url: savedImage?.secure_url,
      public_id: savedImage?.public_id,
    };
    await Image.create(image);

    res.status(201).json({ success: true, data: image, message: "Image generated successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: `Error generating image: ${error}` });
  }
};
