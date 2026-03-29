import { useState } from "react";
import { Bot, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Message {
  id: string;
  role: "bot" | "user";
  content: string;
}

const initialMessages: Message[] = [
  { id: "1", role: "bot", content: "Hi! I'm the TalentOS AI Screener. I can help pre-screen candidates by asking structured interview questions. Select a candidate to begin a screening session, or ask me anything about the hiring pipeline." },
];

export default function ScreeningPage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg: Message = { id: Date.now().toString(), role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    // Simulated bot response
    setTimeout(() => {
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "bot",
        content: "Thanks for your question! This is a demo of the AI screening chatbot. When connected to Lovable Cloud, I'll use AI to conduct structured interviews and evaluate candidate responses in real-time.",
      };
      setMessages((prev) => [...prev, botMsg]);
    }, 800);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div className="animate-reveal-up">
        <h1 className="text-2xl font-semibold leading-tight">AI Screening</h1>
        <p className="text-muted-foreground text-sm mt-1">Automated initial interview screening</p>
      </div>

      <div className="rounded-xl bg-card border border-border/60 shadow-sm flex flex-col h-[calc(100vh-220px)] animate-reveal-up" style={{ animationDelay: "100ms" }}>
        {/* Chat messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""}`}>
              {msg.role === "bot" && (
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Bot className="h-4 w-4" />
                </div>
              )}
              <div className={`max-w-[75%] rounded-xl px-4 py-2.5 text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted"
              }`}>
                {msg.content}
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="border-t border-border p-4">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask a question or start a screening session…"
              className="flex-1 rounded-lg border border-input bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring/30 transition-shadow"
            />
            <Button onClick={handleSend} size="icon" className="shrink-0">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
