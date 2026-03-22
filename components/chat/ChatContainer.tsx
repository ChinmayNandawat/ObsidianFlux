'use client';

import { useState, useEffect, useRef } from 'react';
import { Message } from '../../types';
import { getAIResponse, getUserProfile } from '../../lib/api';
import { ChatMessage } from './ChatMessage';
import { Send, Loader2, Globe, Cpu } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';

export const ChatContainer = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const init = async () => {
      const initialProfile = await getUserProfile();
      
      const initialMessages: Message[] = [
        {
          id: '1',
          role: 'assistant',
          content: `Neural Link established. I have processed your current portfolio delta. Market volatility in the tech sector is presenting a high-probability entry point for the ET Prime Alpha cluster. Shall we initiate a deep-dive simulation?`,
          timestamp: new Date(),
        }
      ];
      setMessages(initialMessages);
    };
    init();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isThinking]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsThinking(true);
    
    try {
      const response = await getAIResponse([...messages, userMessage]);
      setMessages(prev => [...prev, response]);
    } catch (error) {
      console.error('AI Error:', error);
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-[#0b0e14] relative overflow-hidden">
      {/* Session Header */}
      <div className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-background/40 backdrop-blur-md z-10">
        <div className="flex items-center gap-4">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_#00C805]"></div>
          <div>
            <h3 className="text-sm font-bold font-headline tracking-tight">Neural Link Session</h3>
            <p className="text-[10px] text-tertiary uppercase font-bold tracking-widest">Active • Encrypted</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-6 h-6 rounded-full border-2 border-background bg-surface-container-high flex items-center justify-center overflow-hidden relative">
                <Image 
                  src={`https://picsum.photos/seed/${i}/50/50`} 
                  alt="Avatar" 
                  fill 
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
          <button className="text-[10px] font-bold text-tertiary hover:text-white uppercase tracking-widest border border-white/10 px-3 py-1 rounded-full transition-colors">
            Share Session
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-hide"
      >
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
        {isThinking && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-secondary-container/10 border border-secondary-container/20 px-3 py-1.5 rounded-full">
                <Loader2 className="w-3 h-3 text-secondary-container animate-spin" />
                <span className="text-[10px] font-bold text-secondary-container uppercase tracking-widest">Analyzing Intent...</span>
              </div>
              <div className="flex items-center gap-2 bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-full opacity-50">
                <Globe className="w-3 h-3 text-primary" />
                <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Querying ET Ecosystem...</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Floating Input Area */}
      <div className="p-8 pt-0">
        <div className="max-w-4xl mx-auto relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-secondary-container/20 to-primary/20 blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500"></div>
          <div className="relative bg-surface-container-high border border-white/10 rounded-2xl p-2 flex items-center gap-2 shadow-2xl backdrop-blur-xl">
            <button className="p-3 text-tertiary hover:text-white transition-colors">
              <Cpu className="w-5 h-5" />
            </button>
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Transmit instructions to Obsidian Flux..." 
              className="flex-1 bg-transparent border-none focus:ring-0 text-white placeholder:text-tertiary font-medium text-sm py-4"
            />
            <button 
              onClick={handleSend}
              disabled={!input.trim() || isThinking}
              className="bg-primary hover:brightness-110 text-black px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-widest transition-all active:scale-95 flex items-center gap-2 disabled:opacity-50"
            >
              Transmit <Send className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
