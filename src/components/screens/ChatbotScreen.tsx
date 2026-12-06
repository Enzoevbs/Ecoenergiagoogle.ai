import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../../types';
import { Send, Bot, User, Sparkles, Loader2 } from 'lucide-react';

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: '1',
    sender: 'bot',
    text: '🌱 Olá! Eu sou a EcoBot, sua assistente virtual de economia de energia! Como posso te ajudar hoje?',
    timestamp: '10:00',
  },
];

export const ChatbotScreen: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userText = input.trim();
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userText,
          history: messages.map((m) => ({ role: m.sender === 'user' ? 'user' : 'model', text: m.text })),
        }),
      });

      const data = await response.json();
      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: data.reply || 'Desculpe, tive um problema temporário de conexão. Como posso te ajudar?',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error(err);
      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: '💡 Dica da EcoBot: Lembre-se de desligar as lâmpadas ao sair dos cômodos para economizar até 15% na conta de luz!',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, botMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full flex flex-col h-[520px] max-w-md mx-auto p-3 select-none">
      {/* Chat messages box */}
      <div className="flex-1 bg-white border-2 border-[#0c6b37] rounded-3xl p-3 overflow-y-auto flex flex-col gap-3 shadow-sm">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-2 max-w-[85%] ${
              msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'
            }`}
          >
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-xs font-black ${
                msg.sender === 'user'
                  ? 'bg-[#0c6b37] text-white'
                  : 'bg-[#61e03b] text-[#083c1e] border border-[#0c6b37]'
              }`}
            >
              {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div
              className={`p-3 rounded-2xl text-xs font-bold leading-relaxed shadow-xs ${
                msg.sender === 'user'
                  ? 'bg-[#61e03b] text-[#07381c] rounded-tr-none'
                  : 'bg-emerald-50 text-slate-800 border border-emerald-200 rounded-tl-none'
              }`}
            >
              <p className="whitespace-pre-wrap">{msg.text}</p>
              <span className="text-[9px] opacity-60 block text-right mt-1 font-mono">
                {msg.timestamp}
              </span>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center gap-2 mr-auto bg-emerald-50 text-emerald-800 p-2.5 rounded-2xl text-xs font-bold border border-emerald-200">
            <Loader2 className="w-4 h-4 animate-spin text-[#0c6b37]" />
            <span>EcoBot digitando...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Quick Prompts */}
      <div className="flex gap-1.5 overflow-x-auto py-2 px-1 text-[10px] font-bold">
        <button
          onClick={() => setInput('Como economizar no chuveiro?')}
          className="bg-white/90 border border-[#61e03b] hover:bg-[#61e03b] text-[#083c1e] px-2.5 py-1 rounded-full whitespace-nowrap shadow-2xs"
        >
          🚿 Dica do Chuveiro
        </button>
        <button
          onClick={() => setInput('Como funciona o ranking?')}
          className="bg-white/90 border border-[#61e03b] hover:bg-[#61e03b] text-[#083c1e] px-2.5 py-1 rounded-full whitespace-nowrap shadow-2xs"
        >
          🏆 Sobre o Ranking
        </button>
        <button
          onClick={() => setInput('O que é energia solar?')}
          className="bg-white/90 border border-[#61e03b] hover:bg-[#61e03b] text-[#083c1e] px-2.5 py-1 rounded-full whitespace-nowrap shadow-2xs"
        >
          ☀️ Energia Solar
        </button>
      </div>

      {/* Input box */}
      <form onSubmit={handleSend} className="flex gap-2 items-center">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Pergunte algo à EcoBot..."
          className="flex-1 bg-white border-2 border-[#0c6b37] rounded-full px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:ring-2 focus:ring-[#61e03b]"
        />
        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="eco-pill-btn p-2.5 rounded-full flex items-center justify-center cursor-pointer disabled:opacity-50"
        >
          <Send className="w-4 h-4 text-[#07381c]" />
        </button>
      </form>
    </div>
  );
};
