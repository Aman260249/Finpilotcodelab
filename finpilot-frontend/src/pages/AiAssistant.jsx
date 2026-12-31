import React, { useState, useEffect } from 'react';
import { Bot, Send, User } from 'lucide-react';

export default function AiAssistant() {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Hello! I am your Finpilot advisor. Ask me about financial goals or budgets!' },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [context, setContext] = useState({ totalBalance: 0, totalIncome: 0, totalExpense: 0 });

  const token = localStorage.getItem('token');

  useEffect(() => {
    // Fetch user context for AI prompt
    const fetchContext = async () => {
      try { 
        const API_URL = import.meta.env.VITE_API_URL;
        const res = await fetch(`${API_URL}/api/transactions`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (res.ok) {
          const inc = data.filter((t) => t.type === 'income').reduce((a, t) => a + Number(t.amount), 0);
          const exp = data.filter((t) => t.type === 'expense').reduce((a, t) => a + Number(t.amount), 0);
          setContext({ totalIncome: inc, totalExpense: exp, totalBalance: inc - exp });
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchContext();
  }, [token]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input;
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const API_URL = import.meta.env.VITE_API_URL;
        const res = await fetch(`${API_URL}/api/ai/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ prompt: userMsg, userContext: context }),
      });

      const data = await res.json();
      if (res.ok) {
        setMessages((prev) => [...prev, { role: 'assistant', text: data.reply }]);
      } else {
        throw new Error(data.message);
      }
    } catch (err) {
      setMessages((prev) => [...prev, { role: 'assistant', text: 'Error getting response from AI.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-[calc(100vh-100px)] flex flex-col p-4 lg:p-8 space-y-4">
      <div>
        <h1 className="text-xl font-bold text-white">AI Financial Assistant</h1>
        <p className="text-xs text-slate-400">Personalized insights powered by Gemini</p>
      </div>

      <div className="flex-1 bg-[#121215] border border-slate-800 rounded-2xl p-4 overflow-y-auto space-y-4">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {m.role === 'assistant' && (
              <div className="p-2 bg-indigo-600/20 text-indigo-400 rounded-xl h-fit">
                <Bot className="w-4 h-4" />
              </div>
            )}
            <div className={`p-3 rounded-2xl text-xs max-w-[80%] leading-relaxed ${m.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-slate-900 border border-slate-800 text-slate-200'}`}>
              {m.text}
            </div>
            {m.role === 'user' && (
              <div className="p-2 bg-slate-800 text-slate-300 rounded-xl h-fit">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}
        {loading && <p className="text-xs text-slate-500 italic">FinPilot AI is thinking...</p>}
      </div>

      <form onSubmit={handleSend} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask AI e.g. 'How can I increase my savings this month?'"
          className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-indigo-500"
        />
        <button type="submit" className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 rounded-xl flex items-center justify-center transition-colors">
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}