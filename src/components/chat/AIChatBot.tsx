import { useState, useRef, useEffect, useCallback } from "react";
import { MessageSquare, X, Send, Bot, User, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import ReactMarkdown from "react-markdown";
import { Link } from "react-router-dom";

type Message = { role: "user" | "assistant"; content: string };

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/chat`;

const quickActions = [
  { label: "Giới thiệu sản phẩm", message: "Giới thiệu các sản phẩm NFC/RFID của Viconnec" },
  { label: "Tư vấn giải pháp", message: "Tôi cần tư vấn giải pháp chuyển đổi số cho doanh nghiệp" },
  { label: "Xem Demo", message: "Tôi muốn xem demo sản phẩm Viconnec" },
  { label: "Báo giá", message: "Tôi cần báo giá cho giải pháp NFC/RFID" },
];

const AIChatBot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus();
    }
  }, [open]);

  const streamChat = useCallback(async (allMessages: Message[]) => {
    setIsLoading(true);
    let assistantSoFar = "";

    try {
      const resp = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({ messages: allMessages }),
      });

      if (!resp.ok || !resp.body) {
        const errorData = await resp.json().catch(() => ({}));
        throw new Error(errorData.error || "Không thể kết nối AI");
      }

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let textBuffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        textBuffer += decoder.decode(value, { stream: true });

        let newlineIndex: number;
        while ((newlineIndex = textBuffer.indexOf("\n")) !== -1) {
          let line = textBuffer.slice(0, newlineIndex);
          textBuffer = textBuffer.slice(newlineIndex + 1);
          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (line.startsWith(":") || line.trim() === "" || !line.startsWith("data: ")) continue;

          const jsonStr = line.slice(6).trim();
          if (jsonStr === "[DONE]") break;

          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content as string | undefined;
            if (content) {
              assistantSoFar += content;
              setMessages((prev) => {
                const last = prev[prev.length - 1];
                if (last?.role === "assistant") {
                  return prev.map((m, i) => (i === prev.length - 1 ? { ...m, content: assistantSoFar } : m));
                }
                return [...prev, { role: "assistant", content: assistantSoFar }];
              });
            }
          } catch {
            textBuffer = line + "\n" + textBuffer;
            break;
          }
        }
      }
    } catch (e) {
      const errorMsg = e instanceof Error ? e.message : "Đã xảy ra lỗi";
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: `⚠️ ${errorMsg}\n\nVui lòng thử lại hoặc [liên hệ đội ngũ tư vấn](/contact) để được hỗ trợ trực tiếp.` },
      ]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const send = useCallback(
    async (text: string) => {
      if (!text.trim() || isLoading) return;
      const userMsg: Message = { role: "user", content: text.trim() };
      const newMessages = [...messages, userMsg];
      setMessages(newMessages);
      setInput("");
      await streamChat(newMessages);
    },
    [messages, isLoading, streamChat]
  );

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "fixed bottom-6 right-6 z-50 rounded-full shadow-lg transition-all duration-300 flex items-center justify-center",
          "bg-secondary text-secondary-foreground hover:bg-secondary/90",
          "w-14 h-14 hover:scale-105",
          open && "scale-0 opacity-0 pointer-events-none"
        )}
        aria-label="Mở trợ lý AI"
      >
        <MessageSquare size={24} />
      </button>

      {/* Chat panel */}
      <div
        className={cn(
          "fixed bottom-6 right-6 z-50 w-[380px] max-h-[600px] rounded-2xl shadow-2xl border border-border bg-background flex flex-col overflow-hidden transition-all duration-300 origin-bottom-right",
          open ? "scale-100 opacity-100" : "scale-0 opacity-0 pointer-events-none"
        )}
      >
        {/* Header */}
        <div className="bg-primary p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
            <Bot size={22} className="text-secondary-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-primary-foreground text-sm">Viconnec AI</h3>
            <p className="text-primary-foreground/70 text-xs">Trợ lý tư vấn giải pháp</p>
          </div>
          <button onClick={() => setOpen(false)} className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[300px] max-h-[420px]">
          {messages.length === 0 ? (
            <div className="space-y-4">
              <div className="flex gap-2 items-start">
                <div className="w-7 h-7 rounded-full bg-secondary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Bot size={14} className="text-secondary" />
                </div>
                <div className="bg-muted rounded-xl rounded-tl-sm p-3 text-sm text-foreground max-w-[85%]">
                  Xin chào! 👋 Tôi là trợ lý AI của Viconnec. Tôi có thể tư vấn giải pháp NFC/RFID, giới thiệu sản phẩm và hỗ trợ bạn tìm giải pháp phù hợp.
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 pl-9">
                {quickActions.map((action) => (
                  <button
                    key={action.label}
                    onClick={() => send(action.message)}
                    className="text-xs text-left p-2.5 rounded-lg border border-border bg-card hover:bg-muted hover:border-secondary/30 transition-all text-foreground"
                  >
                    {action.label}
                    <ArrowRight size={10} className="inline ml-1 text-secondary" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg, i) => (
              <div key={i} className={cn("flex gap-2 items-start", msg.role === "user" && "flex-row-reverse")}>
                <div
                  className={cn(
                    "w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5",
                    msg.role === "user" ? "bg-secondary" : "bg-secondary/10"
                  )}
                >
                  {msg.role === "user" ? (
                    <User size={14} className="text-secondary-foreground" />
                  ) : (
                    <Bot size={14} className="text-secondary" />
                  )}
                </div>
                <div
                  className={cn(
                    "rounded-xl p-3 text-sm max-w-[85%]",
                    msg.role === "user"
                      ? "bg-secondary text-secondary-foreground rounded-tr-sm"
                      : "bg-muted text-foreground rounded-tl-sm"
                  )}
                >
                  <ReactMarkdown
                    components={{
                      a: ({ href, children }) => {
                        if (href?.startsWith("/")) {
                          return (
                            <Link to={href} className="text-secondary underline hover:text-secondary/80" onClick={() => setOpen(false)}>
                              {children}
                            </Link>
                          );
                        }
                        return (
                          <a href={href} target="_blank" rel="noopener noreferrer" className="text-secondary underline hover:text-secondary/80">
                            {children}
                          </a>
                        );
                      },
                      p: ({ children }) => <p className="mb-1 last:mb-0">{children}</p>,
                      ul: ({ children }) => <ul className="list-disc pl-4 mb-1 space-y-0.5">{children}</ul>,
                      ol: ({ children }) => <ol className="list-decimal pl-4 mb-1 space-y-0.5">{children}</ol>,
                      strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
                    }}
                  >
                    {msg.content}
                  </ReactMarkdown>
                </div>
              </div>
            ))
          )}
          {isLoading && messages[messages.length - 1]?.role === "user" && (
            <div className="flex gap-2 items-start">
              <div className="w-7 h-7 rounded-full bg-secondary/10 flex items-center justify-center shrink-0 mt-0.5">
                <Bot size={14} className="text-secondary" />
              </div>
              <div className="bg-muted rounded-xl rounded-tl-sm p-3">
                <div className="flex gap-1">
                  <span className="w-2 h-2 rounded-full bg-secondary/40 animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-2 h-2 rounded-full bg-secondary/40 animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-2 h-2 rounded-full bg-secondary/40 animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="p-3 border-t border-border bg-card">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex gap-2"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Nhập câu hỏi..."
              disabled={isLoading}
              className="flex-1 bg-muted rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary/30 disabled:opacity-50"
            />
            <Button
              type="submit"
              size="icon"
              disabled={!input.trim() || isLoading}
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-lg shrink-0 h-9 w-9"
            >
              <Send size={16} />
            </Button>
          </form>
          <p className="text-[10px] text-muted-foreground text-center mt-2">
            Powered by Viconnec AI • <Link to="/contact" className="underline" onClick={() => setOpen(false)}>Liên hệ tư vấn viên</Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default AIChatBot;
