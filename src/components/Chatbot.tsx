/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { Send, Mic, Sparkles, User, Bot, CornerDownLeft } from "lucide-react";
import { Message } from "../types";
import { PROFILE } from "../data";

export function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hi! I am VinayGPT, an AI assistant trained on Vinay N V's portfolio and resume. Ask me anything about DeepFish AI, SAFETEEN, his internships, skills, education, or achievements!",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const chatEndRef = useRef<HTMLDivElement>(null);
  const messageContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleVoiceInput = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          role: "assistant",
          content:
            "Voice input is not supported in this browser. Please type your question below.",
        },
      ]);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.onresult = (event: any) => {
      const speechToText = event.results[0][0].transcript;
      setInput(speechToText);
    };

    recognition.onerror = (err: any) => {
      console.error("Speech Recognition Error:", err);
      setIsListening(false);
    };

    if (isListening) {
      recognition.stop();
    } else {
      recognition.start();
    }
  };

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query) return;

    if (!textToSend) {
      setInput("");
    }

    const newUserMsg: Message = {
      id: Math.random().toString(),
      role: "user",
      content: query,
    };

    setMessages((prev) => [...prev, newUserMsg]);
    setIsTyping(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, newUserMsg].map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to contact VinayGPT");
      }

      const data = await res.json();
      const replyText =
        data.choices?.[0]?.message?.content ||
        `I was unable to find that detail right now. Please feel free to email Vinay N V directly at ${PROFILE.email}.`;

      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          role: "assistant",
          content: replyText,
        },
      ]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          role: "assistant",
          content: `I had a brief connection issue. You can reach Vinay N V at ${PROFILE.email} or visit ${PROFILE.githubDisplay} to explore his work.`,
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const PRESETS = [
    "Tell me about Vinay",
    "What is DeepFish AI?",
    "Tell me about SAFETEEN",
    "List his skills and experience",
  ];

  return (
    <div className="flex flex-col h-full bg-[var(--bg-inner)] rounded-2xl border border-[var(--border)] overflow-hidden">
      {/* Top Header Row for Chatbot */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)] bg-[var(--bg-section)]">
        <div className="flex items-center gap-2">
          <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-[var(--hover-bg)] text-[var(--accent)] border border-[var(--border)] text-sm">
            <Bot className="w-5 h-5" />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[var(--accent-secondary)] border-2 border-[var(--bg-section)]" />
          </div>
          <div>
            <h4 className="font-display font-semibold text-xs tracking-tight text-[var(--text)]">
              VinayGPT
            </h4>
            <span className="text-[10px] text-[var(--text-secondary)] tracking-tight flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[var(--accent)]" />
              Gemini Powered
            </span>
          </div>
        </div>
        <div className="text-[10px] px-2 py-0.5 rounded bg-[var(--hover-bg)] text-[var(--accent)] border border-[var(--border)] font-mono">
          Resume KB
        </div>
      </div>

      {/* Messages View Area */}
      <div
        ref={messageContainerRef}
        className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 min-h-[180px]"
      >
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex gap-2.5 max-w-[85%] ${
              m.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
            }`}
          >
            <div
              className={`flex items-center justify-center w-7 h-7 rounded-full shrink-0 border border-[var(--border)] ${
                m.role === "user"
                  ? "bg-[var(--accent)] text-[var(--accent-fg)]"
                  : "bg-[var(--hover-bg)] text-[var(--accent)]"
              }`}
            >
              {m.role === "user" ? (
                <User className="w-4 h-4" />
              ) : (
                <Bot className="w-4 h-4" />
              )}
            </div>
            <div
              className={`px-3 py-2.5 rounded-2xl text-xs leading-relaxed ${
                m.role === "user"
                  ? "bg-[var(--accent)] text-[var(--accent-fg)] rounded-tr-none"
                  : "bg-[var(--bg)] text-[var(--text)] rounded-tl-none border border-[var(--border)]"
              }`}
            >
              {m.content}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex gap-2.5 max-w-[85%] mr-auto">
            <div className="flex items-center justify-center w-7 h-7 rounded-full bg-[var(--hover-bg)] text-[var(--accent)] border border-[var(--border)]">
              <Bot className="w-4 h-4" />
            </div>
            <div className="px-3 py-2 bg-[var(--bg)] border border-[var(--border)] rounded-2xl rounded-tl-none text-[var(--accent)]">
              <div className="typing-row">
                <span className="tr-dot"></span>
                <span className="tr-dot"></span>
                <span className="tr-dot"></span>
              </div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Preset Action Suggestions */}
      {messages.length === 1 && (
        <div className="px-4 pb-3 flex flex-wrap gap-1.5">
          {PRESETS.map((preset) => (
            <button
              key={preset}
              onClick={() => handleSendMessage(preset)}
              className="text-[10px] px-2.5 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--accent)] hover:bg-[var(--hover-bg)] text-[var(--text-secondary)] hover:text-[var(--accent)] transition duration-200 cursor-pointer text-left"
            >
              {preset}
            </button>
          ))}
        </div>
      )}

      {/* Box Input Handler */}
      <div className="p-3 border-t border-[var(--border)] bg-[var(--bg-section)]">
        <div className="relative flex items-center bg-[var(--bg)] rounded-xl border border-[var(--border)] focus-within:border-[var(--accent)] transition duration-200">
          <input
            id="ci"
            type="text"
            className="flex-1 bg-transparent px-3.5 py-2.5 pb-2.5 text-xs text-[var(--text)] placeholder:text-[var(--text-secondary)]/70 focus:outline-none pr-16"
            placeholder="Ask VinayGPT..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
          />
          <div className="absolute right-2 flex items-center gap-1">
            <button
              onClick={handleVoiceInput}
              aria-label="Use Microphone"
              type="button"
              className={`p-1.5 rounded-lg cursor-pointer transition ${
                isListening
                  ? "text-rose-500 bg-rose-500/10"
                  : "text-[var(--text-secondary)] hover:text-[var(--accent)] hover:bg-[var(--hover-bg)]"
              }`}
            >
              <Mic className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleSendMessage()}
              aria-label="Send query"
              type="button"
              className="p-1.5 rounded-lg bg-[var(--accent)] text-[var(--accent-fg)] hover:opacity-90 cursor-pointer transition"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
        <div className="mt-1.5 text-[9px] text-[var(--text-secondary)] text-center flex items-center justify-center gap-1.5">
          <span>Type &amp; Enter or click the send button</span>
          <span className="flex items-center gap-0.5">
            <CornerDownLeft className="w-2.5 h-2.5" />
          </span>
        </div>
      </div>
    </div>
  );
}
