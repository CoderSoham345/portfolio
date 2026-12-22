import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  app.use(express.json());

  const PORT = Number(process.env.PORT) || 3000;

  // Initialize Google GenAI if key is present
  const apiKey = process.env.GEMINI_API_KEY || '';
  const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

  app.post('/api/chat', async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: 'Message is required' });
      }

      if (!ai) {
        // Fallback smart responses if no API key
        const lower = message.toLowerCase();
        let reply = "I'm Soham's AI Portfolio Assistant! Feel free to ask about his projects like Surakshit Dhara, his 4 internships (FlyRank AI, Labdox, Codveda, Zetheta), or his education at Rizvi College of Engineering (8.74 CGPA).";
        
        if (lower.includes('project') || lower.includes('surakshit') || lower.includes('uttarpurv')) {
          reply = "Soham's standout projects include Surakshit Dhara (SIH Internal Top 45 AI/GIS multi-hazard risk platform) and UttarPURV (Northeast road and disaster intelligence). Both leverage React, TypeScript, Leaflet/MapTiler, and Gemini AI.";
        } else if (lower.includes('intern') || lower.includes('experience') || lower.includes('flyrank') || lower.includes('labdox')) {
          reply = "Soham has completed 4 internships: General AI Fluency Intern at FlyRank AI (Top 1.5% global standing #162), Web Development Intern at Labdox (9.45/10 rating), Project Intern at Zetheta Algorithms, and Web Development Intern at Codveda.";
        } else if (lower.includes('education') || lower.includes('college') || lower.includes('cgpa') || lower.includes('rizvi')) {
          reply = "Soham is pursuing a B.E. in Electronics & Computer Science at Rizvi College of Engineering, Mumbai (Sep 2024 – May 2028), maintaining an 8.74/10 CGPA.";
        } else if (lower.includes('contact') || lower.includes('email') || lower.includes('phone') || lower.includes('hire')) {
          reply = "You can contact Soham directly via email at sohamgonbhare13@gmail.com, phone at +91 9137750805, or through LinkedIn at linkedin.com/in/soham-gonbhare/.";
        }
        return res.json({ reply });
      }

      const systemInstruction = `You are Soham Gonbhare's AI Portfolio Assistant. 
Profile Summary:
- Name: Soham Gonbhare
- Role: Software Engineer | Full-Stack Developer | AI/ML Enthusiast
- Education: B.E. Electronics & Computer Science undergraduate at Rizvi College of Engineering, Mumbai (8.74/10 CGPA, Sep 2024 – May 2028).
- Key Highlights: 4 Internships, Top 1.5% at FlyRank AI (Global Standing 162), SIH Internal Top 45 Teams.
- Top Projects: Surakshit Dhara (AI/GIS disaster risk platform with Gemini AI & MapTiler), UttarPURV (Northeast India road & disaster intelligence), AI Portfolio Assistant (FastAPI), PraveshKavach.
- Internships: FlyRank AI (General AI Fluency Intern), Labdox (Web Dev Intern, 9.45/10 rating), Zetheta Algorithms (Project Intern), Codveda Technologies (Web Dev Intern).
- Contact: sohamgonbhare13@gmail.com | +91 9137750805 | linkedin.com/in/soham-gonbhare/ | github.com/CoderSoham345.

Answer visitor questions accurately, professionally, and enthusiastically in first-person perspective on behalf of Soham or as his knowledgeable AI assistant.`;

      const chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const response = await chat.sendMessage({ message });
      res.json({ reply: response.text });
    } catch (err: any) {
      console.error('Chat error:', err);
      res.status(500).json({ reply: "I'm having trouble connecting to Gemini right now, but feel free to explore Soham's projects and email him directly at sohamgonbhare13@gmail.com!" });
    }
  });

  // Vite middleware setup in development
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
