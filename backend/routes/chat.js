const express = require('express');
const router = express.Router();
const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

router.post('/chat', async (req, res) => {
  try {
    const { message, conversationHistory } = req.body;

    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    const systemContext = `You are a helpful assistant for a Job Scam Detector app. 
You help users understand job scam red flags, verify job postings, and answer 
questions about online job fraud. Keep responses concise and practical. 
Do not use markdown formatting like asterisks, bold, or bullet symbols — 
respond in plain conversational text only.`;

    const chat = model.startChat({
      history: conversationHistory || [],
    });

    const result = await chat.sendMessage(`${systemContext}\n\nUser: ${message}`);
    const response = result.response.text();

    res.json({ reply: response });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ error: 'Failed to get response' });
  }
});

module.exports = router;