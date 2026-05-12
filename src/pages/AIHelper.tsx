import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { 
  Bot, 
  Send, 
  Sparkles, 
  User, 
  BookOpen, 
  History,
  TrendingUp,
  BrainCircuit,
  MessageSquare,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { useAuth } from '../contexts/AuthContext';
import { collection, getDocs, limit, query } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Book } from '../types';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

const AIHelper = () => {
  const { profile } = useAuth();
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; content: string }[]>([
    { role: 'model', content: "Hello! I'm IntelliBot, your AI library assistant. How can I help you today? I can recommend books, help with research, or check library policies." }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [recommendations, setRecommendations] = useState<Book[]>([]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  useEffect(() => {
    // Fetch some books for context-aware recommendations demo
    const fetchBooks = async () => {
      const q = query(collection(db, 'books'), limit(4));
      const snap = await getDocs(q);
      const data: Book[] = [];
      snap.forEach(d => data.push({ id: d.id, ...d.data() } as Book));
      setRecommendations(data);
    };
    fetchBooks();
  }, []);

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsTyping(true);

    try {
      const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
      const contextBooks = recommendations.map(b => `- ${b.title} by ${b.author} (${b.category})`).join('\n');
      
      const chat = model.startChat({
        history: [
          {
            role: "user",
            parts: [{ text: `You are an expert Librarian AI for IntelliLibrary. 
              The current user is ${profile?.name}. 
              Current library context books: 
              ${contextBooks}
              Be helpful, professional, and slightly futuristic. Recommend books based on these when applicable.` }],
          },
          {
            role: "model",
            parts: [{ text: "Understood. I am IntelliBot, ready to assist." }],
          },
        ],
      });

      const result = await chat.sendMessage(userMessage);
      const response = await result.response;
      const text = response.text();

      setMessages(prev => [...prev, { role: 'model', content: text }]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'model', content: "I'm sorry, I encountered an error processing your request. Please try again later." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="h-[calc(100vh-14rem)] grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Sidebar Suggestions */}
      <div className="hidden lg:flex flex-col gap-6">
        <div className="glass-card p-6 border-white/5">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center">
              <BrainCircuit className="text-blue-400 w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-lg">AI Recommendations</h3>
          </div>
          <div className="space-y-4">
            {recommendations.length > 0 ? recommendations.map((book, i) => (
               <motion.div 
                 initial={{ opacity: 0, x: -10 }}
                 animate={{ opacity: 1, x: 0 }}
                 transition={{ delay: i * 0.1 }}
                 key={book.id} 
                 className="p-3 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors cursor-pointer group"
               >
                 <p className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-1">{book.category}</p>
                 <p className="text-sm font-semibold truncate group-hover:text-blue-300">{book.title}</p>
                 <p className="text-[10px] text-slate-500 mt-1">Based on global trends</p>
               </motion.div>
            )) : (
              <p className="text-sm text-slate-500 italic">Exploring the shelves...</p>
            )}
          </div>
        </div>

        <div className="glass-card p-6 border-white/5 flex-1">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-purple-500/10 rounded-xl flex items-center justify-center">
               <History className="text-purple-400 w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-lg">Recent Queries</h3>
          </div>
          <div className="space-y-3">
             {["Mock technical interview for Java", "Common SQL queries for interviews", "Explain System Design basics", "How to answer 'Tell me about yourself'"].map((q, i) => (
                <button key={i} onClick={() => setInput(q)} className="text-xs text-slate-400 hover:text-white transition-colors block text-left bg-white/5 px-3 py-2 rounded-lg w-full hover:bg-white/10">
                   {q}
                </button>
             ))}
          </div>
        </div>
      </div>

      {/* Main Chat Interface */}
      <div className="lg:col-span-2 flex flex-col glass-card border-white/5 overflow-hidden">
        <header className="px-6 py-4 border-b border-white/5 flex items-center justify-between bg-white/5 backdrop-blur-md">
           <div className="flex items-center gap-3">
              <div className="relative">
                 <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                    <Bot className="text-white w-6 h-6" />
                 </div>
                 <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-slate-900" />
              </div>
              <div>
                 <h4 className="font-display font-bold">IntelliBot</h4>
                 <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">Active Assistant</p>
              </div>
           </div>
           <div className="flex gap-2">
              <button className="p-2 text-slate-500 hover:text-white transition-colors"><Sparkles className="w-5 h-5" /></button>
              <button onClick={() => setMessages([{ role: 'model', content: "Resetting conversation... How can I help you now?" }])} className="p-2 text-slate-500 hover:text-red-400 transition-colors"><X className="w-5 h-5" /></button>
           </div>
        </header>

        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
          {messages.map((msg, i) => (
            <motion.div 
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               key={i} 
               className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                msg.role === 'model' ? 'bg-blue-600/20 text-blue-400' : 'bg-white/10 text-slate-400'
              }`}>
                {msg.role === 'model' ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
              </div>
              <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${
                msg.role === 'model' ? 'bg-white/5 border border-white/5 text-slate-300' : 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
              }`}>
                <div className="markdown-body prose prose-invert prose-sm max-w-none">
                  <ReactMarkdown>
                    {msg.content}
                  </ReactMarkdown>
                </div>
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-lg bg-blue-600/20 text-blue-400 flex items-center justify-center group">
                 <Bot className="w-5 h-5 animate-pulse" />
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex gap-1">
                 <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                 <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                 <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" />
              </div>
            </div>
          )}
        </div>

        <form onSubmit={handleSendMessage} className="p-6 border-t border-white/5 bg-slate-900/50">
           <div className="relative flex items-center gap-3">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask IntelliBot anything..."
                className="flex-1 bg-white/5 border border-white/5 rounded-2xl py-4 pl-6 pr-16 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/40 transition-all placeholder:text-slate-600"
              />
              <button 
                type="submit" 
                disabled={!input.trim() || isTyping}
                className="absolute right-2 p-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-all shadow-lg shadow-blue-500/20 disabled:opacity-50"
              >
                <Send className="w-5 h-5" />
              </button>
           </div>
           <p className="text-[10px] text-center text-slate-600 mt-4 uppercase tracking-[0.2em] font-bold">
              Powered by Google Gemini 2.0 • AI-Driven Resource Discovery
           </p>
        </form>
      </div>
    </div>
  );
};

export default AIHelper;
