const express = require('express');
const { GoogleGenAI } = require('@google/genai');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/chat', protect, async (req, res) => {
  try {
    const { prompt, userContext } = req.body;

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ message: 'GEMINI_API_KEY missing in .env' });
    }

    // Initialize SDK inside request or with explicit apiKey option
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    const systemPrompt = `You are FinPilot AI, a financial advisor. 
    Metrics: Balance: ₹${userContext?.totalBalance || 0}, Income: ₹${userContext?.totalIncome || 0}, Expense: ₹${userContext?.totalExpense || 0}. 
    User Question: ${prompt}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: systemPrompt,
    });

    res.json({ reply: response.text });
  } catch (error) {
    console.error('AI Route Terminal Error:', error);
    res.status(500).json({ message: error.message || 'AI processing failed' });
  }
});

module.exports = router;