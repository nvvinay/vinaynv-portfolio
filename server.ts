/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

if (process.env.NODE_ENV !== "production") {
  dotenv.config();
}

const KB = [
  {
    tags: [
      "who",
      "vinay",
      "about",
      "himself",
      "introduce",
      "person",
      "student",
      "background",
      "he",
      "location",
      "shimoga",
    ],
    content:
      "Vinay N V is a final-year B.E. student in Artificial Intelligence and Machine Learning at Jawaharlal Nehru New College of Engineering (JNNCE), Shivamogga, based in Shimoga, India. He has hands-on experience in Machine Learning, Deep Learning, Computer Vision, and Data Analysis, and is the Co-founder of DeepFish AI LLP, a DPIIT-recognised startup under Startup India.",
  },
  {
    tags: ["education", "cgpa", "grade", "marks", "score", "jnnce", "college", "school", "puc"],
    content:
      "Vinay N V is pursuing B.E. in Artificial Intelligence and Machine Learning at JNNCE, Shivamogga (2023–2027 Expected) with a CGPA of 7.67. Earlier, he scored 87.83% in PUC (PCMCS, 2021–2023) at Sri Adi Chunchanagiri Independent PU College and 83% in 10th Standard (2020–2021) at Sri Adichunchanagiri Composite English High School.",
  },
  {
    tags: ["project", "deepfish", "fish", "yolo", "cnn", "opencv", "startup", "dpiit", "msme"],
    content:
      "DeepFish AI is a real-time fish species identification solution co-developed under DeepFish AI LLP, recognised through DPIIT Startup India and MSME registration. It uses a YOLOv8 detection and CNN classification pipeline with real-time OpenCV inference, achieving 93% detection performance.",
  },
  {
    tags: [
      "project",
      "safeteen",
      "teen",
      "safety",
      "flutter",
      "kotlin",
      "mobilefacenet",
      "tflite",
      "accessibility",
      "liveness",
    ],
    content:
      "SAFETEEN is an AI-powered teen safety and social media addiction prevention ecosystem built with Flutter, Dart, Python, TensorFlow Lite, Google ML Kit, Kotlin, and Android Accessibility Service. It features facial detection, blink-based liveness verification, apparent-age estimation, MobileFaceNet 192-dimensional embeddings for multi-child profile identification, parent-authorised PIN access, screen-time tracking, and configurable app time limits.",
  },
  {
    tags: ["project", "microsleep", "drowsiness", "driver", "mediapipe", "ear", "fatigue", "cv"],
    content:
      "AI-Powered Microsleep Detection is a mini project built with Python, OpenCV, MediaPipe, and Computer Vision. It is a real-time driver drowsiness monitoring system using computer vision, facial landmark analysis, and Eye Aspect Ratio (EAR)-based analysis to detect prolonged eye closure and generate real-time alerts when microsleep or fatigue indicators are detected.",
  },
  {
    tags: ["project", "cellroute", "v2x", "routing", "bangalore", "graph", "cellular", "gnn"],
    content:
      "CellRoute AI is a cellular-aware intelligent routing engine for reliable Vehicle-to-Everything (V2X) communication across Bangalore built using Graph Neural Networks, V2X, and Travel-Time Simulation. It optimises vehicle paths using real-time cellular connectivity, signal attenuation, and travel-time metrics through graph neural routing pipelines and large-scale travel-time simulation.",
  },
  {
    tags: ["experience", "internship", "work", "elevate", "infosys", "springboard", "acm", "treasurer"],
    content:
      "Vinay N V's experience includes Data Analyst Intern at Elevate Labs (February 2026 – March 2026), processing 1,500+ records with Excel, SQL, and Python and building Power BI dashboards; AI Intern at Infosys Springboard Virtual Internship 6.0 (October 2025 – December 2025) building and testing ML solutions with NumPy, Pandas, and Scikit-learn; and Treasurer at ACM Student Chapter – JNNCE (2026 – Present).",
  },
  {
    tags: ["skills", "tech", "stack", "programming", "python", "flutter", "docker", "languages", "soft"],
    content:
      "Vinay's skills span Programming (Python, C, SQL, Dart, Kotlin, Java Basics), AI/ML (Machine Learning, Deep Learning, NLP, Computer Vision, Generative AI, Agentic AI), Libraries (TensorFlow, YOLOv8, OpenCV, MediaPipe, NumPy, Pandas), Data Analytics (Data Analysis, Power BI, Microsoft Excel, MySQL), App/Web/Deployment (Flutter, React, Streamlit, Docker, Kubernetes), Tools (Git, GitHub, Jupyter Notebook, Google Colab, Linux, VS Code, Hugging Face), Soft Skills (Leadership, Team Collaboration, Problem Solving, Communication, Time Management), and Languages (English, Kannada, Hindi).",
  },
  {
    tags: ["achievements", "award", "grant", "iedc", "mahe", "ide", "bootcamp"],
    content:
      "Vinay's achievements include co-founding DeepFish AI LLP (DPIIT-recognised Startup India venture), receiving a ₹2.5 lakh NewGen IEDC grant funding award, reaching Top 10 teams in the MAHE Mobility Challenge 2026 at MIT Bengaluru, and participating in IDE Bootcamp Edition 3 Phase I organised by AICTE, Ministry of Education, and Wadhwani Foundation.",
  },
  {
    tags: ["certifications", "certificate", "elevate", "vault", "ibm", "skillsbuild"],
    content:
      "Vinay's certifications are Data Analyst Internship Completion from Elevate Labs, Python Programming Internship Completion from Vault Of Codes, and Artificial Intelligence Fundamentals from IBM SkillsBuild.",
  },
  {
    tags: ["contact", "email", "phone", "linkedin", "github", "reach", "hire"],
    content:
      "You can contact Vinay N V via email at nv.vinay2005@gmail.com or phone at +91 9019943491. He is based in Shimoga, India, with profiles at linkedin.com/in/vinay-nv-aiml and github.com/nvvinay.",
  },
];

function retrieve(query: string, topK: number = 3): string[] {
  const q = query.toLowerCase();
  const words = q.split(/\s+/).filter((w) => w.length > 2);
  const scored = KB.map((chunk) => {
    let score = 0;
    chunk.tags.forEach((tag) => {
      if (q.includes(tag)) score += 3;
    });
    words.forEach((w) => {
      chunk.tags.forEach((tag) => {
        if (tag.includes(w) || w.includes(tag)) score += 1;
      });
      if (w.length > 3 && chunk.content.toLowerCase().includes(w)) {
        score += 2;
      }
    });
    return { chunk, score };
  });

  const results = scored
    .sort((a, b) => b.score - a.score)
    .slice(0, topK)
    .filter((x) => x.score > 0);

  if (results.length === 0) {
    return [KB[0].content, KB[7].content];
  }
  return results.map((x) => x.chunk.content);
}

function buildPrompt(query: string): string {
  const chunks = retrieve(query, 3);
  const context = "\n=== RELEVANT INFO ===\n" + chunks.join("\n\n");
  return (
    "You are VinayGPT, an assistant on Vinay N V's portfolio website.\n" +
    "Rules:\n" +
    "- Answer in 2-4 clear, natural sentences. Be friendly and informative.\n" +
    "- Do NOT use emojis, bullet points, asterisks, or any special symbols.\n" +
    '- Write in plain flowing prose. If listing things, use "and" or commas naturally.\n' +
    "- Only answer about Vinay N V. For anything else redirect to nv.vinay2005@gmail.com.\n" +
    "- Use ONLY the provided context below. Never invent information.\n" +
    context
  );
}

const app = express();
app.use(express.json());

function isValidApiKey(key: string | undefined): boolean {
  if (!key) return false;
  const k = key.trim().toLowerCase();
  if (
    k === "" ||
    k.includes("placeholder") ||
    k.includes("paste your") ||
    k.includes("your_api_key") ||
    k.includes("your-api-key") ||
    k.includes("key_here") ||
    k.includes("my_gemini_api_key")
  ) {
    return false;
  }
  return true;
}

let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// API router for Portfolio Chatbot (VinayGPT)
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Missing messages array" });
    }

    const userMsg = messages[messages.length - 1];
    const question = userMsg?.content || "";
    const sysInstruction = buildPrompt(question);

    const apiKey = process.env.GEMINI_API_KEY;
    if (!isValidApiKey(apiKey)) {
      const docs = retrieve(question, 1);
      return res.json({
        choices: [
          {
            message: {
              role: "assistant",
              content:
                docs[0] ||
                "I am Vinay N V's AI portfolio assistant. Feel free to contact him at nv.vinay2005@gmail.com or visit his GitHub at github.com/nvvinay.",
            },
          },
        ],
      });
    }

    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: question,
      config: {
        systemInstruction: sysInstruction,
      },
    });

    const reply =
      response.text ||
      "I am here to help you learn about Vinay N V's skills and projects. You can also reach him at nv.vinay2005@gmail.com.";

    return res.json({
      choices: [
        {
          message: {
            role: "assistant",
            content: reply,
          },
        },
      ],
    });
  } catch (err: any) {
    console.error("Express /api/chat error:", err);
    return res.status(500).json({ error: err.message || "Internal Server Error" });
  }
});

// API route for Contact form submissions
app.post("/api/email", (req, res) => {
  const { from_name, from_email, company, message } = req.body;
  console.log("=== RECEIVED NEW CONTACT MESSAGE ===");
  console.log(`From: ${from_name} <${from_email}>`);
  console.log(`Company: ${company || "N/A"}`);
  console.log(`Message: ${message}`);
  console.log("=====================================");

  return res.json({ success: true, message: "Message received successfully!" });
});

const isProd = process.env.NODE_ENV === "production" || process.env.VERCEL === "1";

if (!isProd) {
  const setupVite = async () => {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  };
  setupVite().catch((err) => {
    console.error("Vite server initialization failed:", err);
  });
} else {
  const distPath = path.join(process.cwd(), "dist");
  app.use(express.static(distPath));
  app.get("*", (req, res, next) => {
    res.sendFile(path.join(distPath, "index.html"), (err) => {
      if (err) next();
    });
  });
}

if (process.env.VERCEL !== "1") {
  const PORT = 3000;
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server starting on port ${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
  });
}

export default app;
