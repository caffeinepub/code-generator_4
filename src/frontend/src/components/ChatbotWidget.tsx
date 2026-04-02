import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bot, MessageCircle, Send, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useTheme } from "../App";

interface Message {
  id: string;
  role: "user" | "bot";
  text: string;
}

const RESPONSES: { pattern: RegExp; reply: string }[] = [
  {
    pattern: /generat|prompt|how to.*gen|ai/i,
    reply:
      "The **Generator** tab lets you describe any website in plain English. Just type your idea (e.g. 'a portfolio for a photographer') and click **Generate Code**. You'll get separate HTML, CSS and JavaScript that you can copy, edit, and use immediately.",
  },
  {
    pattern: /canvas|drag|drop|paint|draw/i,
    reply:
      "In the **My Canvas** tab you can visually design a page! Drag elements from the left palette onto the canvas. Click to select, double-click to edit text, and drag corners to resize. The code panel on the right updates in real-time as you build.",
  },
  {
    pattern: /save|project|store|load/i,
    reply:
      "On the Generator page, after generating code you'll see a **Save Project** section. Give it a name and click Save — it will be stored on the ICP blockchain. You can load or delete saved projects from the list below the prompt.",
  },
  {
    pattern: /publish|git|github|deploy|export/i,
    reply:
      "Click the **Publish to GitHub** button in the nav bar (or inside the Generator/Canvas pages). A modal will appear where you can download a self-contained HTML file or copy the code. Follow the built-in GitHub Pages instructions to deploy for free!",
  },
  {
    pattern: /dark|light|theme|mode|toggle/i,
    reply:
      "Use the **Sun/Moon icon** in the top-right of the navigation bar to toggle between dark and light mode. Your preference is saved automatically in your browser.",
  },
  {
    pattern: /link|image|photo|product|url/i,
    reply:
      "In **My Canvas**, add a **Link+Image** element from the palette. Select it on the canvas and you'll see two input fields at the bottom: one for the **image URL** (what's displayed) and one for the **link URL** (where it goes when clicked).",
  },
  {
    pattern:
      /template|example|portfolio|blog|shop|ecommerce|restaur|dashboard|landing/i,
    reply:
      "The Generator supports smart templates! Try prompts like 'portfolio for a UX designer', 'e-commerce jewelry shop', 'restaurant landing page', 'SaaS startup', 'personal blog', or 'analytics dashboard'. It detects keywords and generates a matching template.",
  },
  {
    pattern: /hello|hi|hey|hola|start/i,
    reply:
      "Hi there! 👋 I'm your Code Generator assistant. I can help you understand the **Generator**, **My Canvas**, saving projects, publishing, and more. What would you like to know?",
  },
];

function getBotReply(input: string): string {
  const match = RESPONSES.find((r) => r.pattern.test(input));
  return (
    match?.reply ??
    "I'm here to help! You can ask me about the **Generator** (prompt-to-code), **My Canvas** (drag-and-drop builder), saving projects, publishing to GitHub, or the dark/light mode toggle."
  );
}

export default function ChatbotWidget() {
  const { isDark } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "bot",
      text: "Hi! I'm your Code Generator assistant. Ask me anything about how to use the platform!",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen, scrollToBottom]);

  useEffect(() => {
    scrollToBottom();
  }, [scrollToBottom]);

  const sendMessage = useCallback(async () => {
    const text = input.trim();
    if (!text) return;
    setInput("");

    const userMsg: Message = { id: Date.now().toString(), role: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    await new Promise((r) => setTimeout(r, 800));

    const reply = getBotReply(text);
    setIsTyping(false);
    setMessages((prev) => [
      ...prev,
      { id: (Date.now() + 1).toString(), role: "bot", text: reply },
    ]);
  }, [input]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // Format simple **bold** markdown
  const formatText = (text: string) => {
    return text.split(/\*\*([^*]+)\*\*/).map((part, i) =>
      // biome-ignore lint/suspicious/noArrayIndexKey: safe for static text split
      i % 2 === 1 ? <strong key={i}>{part}</strong> : part,
    );
  };

  const panelBg = isDark
    ? "bg-[#111827] border-[#1F2937]"
    : "bg-white border-slate-200";
  const headerBg = isDark
    ? "bg-[#0F1623] border-[#1F2937]"
    : "bg-slate-50 border-slate-200";
  const msgUserBg = "bg-[#3B82F6] text-white";
  const msgBotBg = isDark
    ? "bg-[#1F2937] text-[#E5E7EB]"
    : "bg-slate-100 text-slate-800";
  const muted = isDark ? "text-[#94A3B8]" : "text-slate-500";

  return (
    <>
      {/* Chat panel */}
      {isOpen && (
        <div
          data-ocid="chatbot.panel"
          className={`fixed bottom-20 right-4 w-80 rounded-2xl border shadow-panel overflow-hidden z-50 flex flex-col animate-slide-up ${panelBg}`}
          style={{ height: 480 }}
        >
          {/* Header */}
          <div
            className={`flex items-center justify-between px-4 py-3 border-b ${headerBg}`}
          >
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-[#38BDF8]/20 flex items-center justify-center">
                <Bot size={14} className="text-[#38BDF8]" />
              </div>
              <div>
                <p
                  className={`text-sm font-semibold ${isDark ? "text-[#E5E7EB]" : "text-slate-800"}`}
                >
                  Assistant
                </p>
                <p className={`text-[10px] ${muted}`}>Code Generator guide</p>
              </div>
            </div>
            <button
              type="button"
              data-ocid="chatbot.close_button"
              onClick={() => setIsOpen(false)}
              className={`w-7 h-7 rounded-md flex items-center justify-center ${isDark ? "text-[#94A3B8] hover:bg-[#1F2937]" : "text-slate-400 hover:bg-slate-200"}`}
            >
              <X size={14} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-3 py-3 flex flex-col gap-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] text-sm rounded-2xl px-3 py-2 leading-relaxed ${
                    msg.role === "user" ? msgUserBg : msgBotBg
                  }`}
                >
                  {formatText(msg.text)}
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {isTyping && (
              <div
                data-ocid="chatbot.loading_state"
                className="flex justify-start"
              >
                <div
                  className={`${msgBotBg} rounded-2xl px-4 py-3 flex gap-1.5 items-center`}
                >
                  <span className="typing-dot w-2 h-2 rounded-full bg-current opacity-60" />
                  <span className="typing-dot w-2 h-2 rounded-full bg-current opacity-60" />
                  <span className="typing-dot w-2 h-2 rounded-full bg-current opacity-60" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick suggestions */}
          <div
            className={`px-3 py-2 flex gap-1.5 overflow-x-auto border-t ${
              isDark ? "border-[#1F2937]" : "border-slate-100"
            }`}
          >
            {["How to generate?", "My Canvas", "Save project", "Publish"].map(
              (q) => (
                <button
                  key={q}
                  type="button"
                  data-ocid="chatbot.suggestion.button"
                  onClick={() => {
                    setInput(q);
                    inputRef.current?.focus();
                  }}
                  className={`shrink-0 text-[11px] px-2.5 py-1 rounded-full border transition-colors ${
                    isDark
                      ? "border-[#1F2937] text-[#94A3B8] hover:border-[#38BDF8] hover:text-[#38BDF8]"
                      : "border-slate-200 text-slate-500 hover:border-blue-400 hover:text-blue-600"
                  }`}
                >
                  {q}
                </button>
              ),
            )}
          </div>

          {/* Input */}
          <div
            className={`flex items-center gap-2 px-3 py-3 border-t ${
              isDark ? "border-[#1F2937]" : "border-slate-200"
            }`}
          >
            <Input
              data-ocid="chatbot.input"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask me anything..."
              className={`flex-1 text-sm h-8 ${
                isDark
                  ? "bg-[#0B1220] border-[#1F2937] text-[#E5E7EB] placeholder-[#64748B]"
                  : ""
              }`}
            />
            <Button
              data-ocid="chatbot.send.button"
              onClick={sendMessage}
              disabled={!input.trim() || isTyping}
              size="sm"
              className="h-8 w-8 p-0 bg-[#3B82F6] hover:bg-[#2563EB] text-white shrink-0"
            >
              <Send size={13} />
            </Button>
          </div>
        </div>
      )}

      {/* Floating trigger button */}
      <button
        type="button"
        data-ocid="chatbot.open_modal_button"
        onClick={() => setIsOpen((o) => !o)}
        aria-label="Open chatbot assistant"
        className={`fixed bottom-4 right-4 w-12 h-12 rounded-full shadow-panel flex items-center justify-center z-50 transition-transform hover:scale-105 ${
          isOpen ? "bg-[#1F2937]" : "bg-[#3B82F6] hover:bg-[#2563EB]"
        } text-white`}
      >
        {isOpen ? <X size={18} /> : <MessageCircle size={20} />}
      </button>
    </>
  );
}
