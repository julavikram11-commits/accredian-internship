"use client";

import { useState, useEffect, useRef } from "react";
import { Sparkles, X, Send, Bot, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function AIAgent() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi! I'm your Accredian AI guide. ✨ Need help finding the perfect enterprise learning program or tracking ROI?",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, isOpen]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    // Add user message
    setMessages((prev) => [...prev, { role: "user", text: inputValue }]);
    setInputValue("");
    setIsTyping(true);

    // Mock AI response
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "That sounds like a great initiative! Implementing structured learning can dramatically boost retention. Our scalable enterprise framework integrates seamlessly. Would you like to schedule a demo to see the analytics dashboard?",
        },
      ]);
    }, 1500);
  };

  // Preset suggestions
  const handleSuggestion = (text: string) => {
    setInputValue(text);
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-[#1a73e8] to-[#7c3aed] rounded-full shadow-[0_0_30px_rgba(124,58,237,0.4)] flex items-center justify-center z-50 text-white border-2 border-white/20 overflow-hidden group"
            aria-label="Open AI Assistant"
          >
            {/* Soft pulse ring */}
            <div className="absolute inset-0 rounded-full animate-ping opacity-30 bg-white" />
            <Sparkles className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed bottom-6 right-6 w-[350px] sm:w-[380px] h-[520px] max-h-[85vh] flex flex-col bg-white rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.2)] border border-[#e2e8f0] overflow-hidden z-50"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#0d2137] to-[#1a73e8] px-5 py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-white backdrop-blur-sm shadow-inner relative">
                  <Bot className="w-5 h-5" />
                  <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-green-400 border-2 border-[#0d2137] rounded-full"></div>
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">Accredian AI</h3>
                  <div className="text-white/70 text-xs">Always online</div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/70 hover:text-white hover:bg-white/10 p-1.5 rounded-lg transition-colors"
                aria-label="Close chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 bg-[#f8fafc] flex flex-col gap-4">
              {messages.map((msg, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={idx}
                  className={`flex gap-3 max-w-[85%] ${
                    msg.role === "user" ? "self-end flex-row-reverse" : "self-start"
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-1 ${
                      msg.role === "user"
                        ? "bg-[#1e293b] text-white"
                        : "bg-[#e8f0fe] text-[#1a73e8]"
                    }`}
                  >
                    {msg.role === "user" ? (
                      <User className="w-4 h-4" />
                    ) : (
                      <Bot className="w-4 h-4" />
                    )}
                  </div>
                  <div
                    className={`p-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                      msg.role === "user"
                        ? "bg-[#1a73e8] text-white rounded-tr-sm"
                        : "bg-white text-[#334155] border border-[#f1f5f9] rounded-tl-sm"
                    }`}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex gap-3 max-w-[80%] self-start"
                >
                  <div className="w-7 h-7 rounded-full bg-[#e8f0fe] text-[#1a73e8] flex items-center justify-center shrink-0 mt-1">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="p-4 bg-white border border-[#f1f5f9] rounded-2xl rounded-tl-sm flex gap-1 shadow-sm">
                    <motion.div
                      className="w-1.5 h-1.5 bg-[#cbd5e1] rounded-full"
                      animate={{ y: [0, -3, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                    />
                    <motion.div
                      className="w-1.5 h-1.5 bg-[#cbd5e1] rounded-full"
                      animate={{ y: [0, -3, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                    />
                    <motion.div
                      className="w-1.5 h-1.5 bg-[#cbd5e1] rounded-full"
                      animate={{ y: [0, -3, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                    />
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions */}
            {messages.length === 1 && (
              <div className="px-4 pb-2 bg-[#f8fafc] flex gap-2 overflow-x-auto no-scrollbar mask-gradient-x">
                {[
                  "Pricing plans?",
                  "LMS integrations?",
                  "Talk to sales",
                ].map((s) => (
                  <button
                    key={s}
                    onClick={() => handleSuggestion(s)}
                    className="whitespace-nowrap px-3 py-1.5 bg-white border border-[#e2e8f0] rounded-full text-xs text-[#1a73e8] hover:bg-[#e8f0fe] hover:border-[#1a73e8] transition-colors shadow-sm"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-[#f1f5f9] shrink-0">
              <form
                onSubmit={handleSend}
                className="flex items-center gap-2 relative shadow-sm rounded-xl overflow-hidden border border-[#e2e8f0] focus-within:border-[#1a73e8] focus-within:ring-1 focus-within:ring-[#1a73e8] transition-all bg-white"
              >
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask Accredian AI..."
                  className="flex-1 py-3 px-4 outline-none text-sm text-[#334155] placeholder-[#94a3b8] bg-transparent"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isTyping}
                  className="p-2 mr-1 text-white bg-[#1a73e8] rounded-lg hover:bg-[#1557b0] transition-colors disabled:opacity-50 disabled:cursor-not-allowed group"
                  aria-label="Send message"
                >
                  <Send className="w-4 h-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </form>
              <div className="text-center mt-3 text-[10px] text-[#94a3b8] flex items-center justify-center gap-1">
                <span>Powered by</span>
                <Sparkles className="w-3 h-3 text-[#1a73e8]" />
                <span className="font-semibold text-[#64748b]">AI</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
