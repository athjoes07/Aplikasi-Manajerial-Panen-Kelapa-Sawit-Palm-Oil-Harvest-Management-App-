import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { format } from 'date-fns';
import { Send, User, Search, Hash } from 'lucide-react';
import { useFirestore } from '../hooks/useFirestore';
import { ChatMessage, ChatSession } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { serverTimestamp, collection, query, orderBy, onSnapshot, addDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { cn } from '../lib/utils';

export const Chat = () => {
  const { t } = useTranslation();
  const { profile } = useAuth();
  const [activeChannel, setActiveChannel] = useState('general');
  const [messages, setMessages] = useState<any[]>([]);
  const [inputValue, setInputValue] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Standard chat logic using real Firestore listeners
    const q = query(
      collection(db, 'channels', activeChannel, 'messages'),
      orderBy('createdAt', 'asc')
    );

    const unsub = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setMessages(msgs);
      setTimeout(() => scrollRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
    });

    return () => unsub();
  }, [activeChannel]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || !profile) return;

    try {
      await addDoc(collection(db, 'channels', activeChannel, 'messages'), {
        text: inputValue,
        senderId: profile.userId,
        senderName: profile.name,
        createdAt: serverTimestamp()
      });
      setInputValue('');
    } catch (error) {
      console.error("Chat Error:", error);
    }
  };

  const channels = ['general', 'harvest-ops', 'maintenance', 'management'];

  return (
    <div className="h-[calc(100vh-12rem)] flex bg-white border border-zinc-200 overflow-hidden">
       {/* Channel Sidebar */}
       <div className="w-64 border-r border-zinc-200 flex flex-col">
          <div className="p-4 border-b border-zinc-200 bg-zinc-50">
             <div className="relative">
                <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                <input type="text" placeholder="Jump to..." className="w-full bg-white border border-zinc-200 pl-8 pr-2 py-1 text-xs" />
             </div>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-1">
             <h4 className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-2">Channels</h4>
             {channels.map(ch => (
               <button 
                key={ch}
                onClick={() => setActiveChannel(ch)}
                className={cn(
                  "w-full flex items-center gap-2 p-2 text-sm font-medium transition-colors",
                  activeChannel === ch ? "bg-black text-white" : "text-zinc-600 hover:bg-zinc-100"
                )}
               >
                 <Hash size={14} /> {ch}
               </button>
             ))}
             
             <h4 className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mt-6 mb-2">Personnel</h4>
             {[1, 2, 3].map(p => (
                <div key={p} className="flex items-center gap-2 p-2 grayscale opacity-50 cursor-not-allowed">
                   <div className="w-6 h-6 rounded-full bg-zinc-200" />
                   <span className="text-xs">User_{p}0{p}</span>
                </div>
             ))}
          </div>
       </div>

       {/* Chat Area */}
       <div className="flex-1 flex flex-col bg-[#F9F9F7]">
          <div className="h-14 border-b border-zinc-200 bg-white px-6 flex items-center justify-between">
             <h3 className="font-bold uppercase tracking-tight italic serif">#{activeChannel}</h3>
             <div className="text-[10px] font-bold text-zinc-400 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500" /> SYSTEM ACTIVE
             </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
             {messages.length === 0 && (
               <div className="text-center text-zinc-400 py-12 text-sm italic">
                  Beginning of secure communication for #{activeChannel}
               </div>
             )}
             {messages.map((msg) => (
               <div 
                key={msg.id} 
                className={cn(
                  "flex items-start gap-4 max-w-2xl",
                  msg.senderId === profile?.userId ? "ml-auto flex-row-reverse" : ""
                )}
               >
                  <div className={cn("w-8 h-8 flex-shrink-0 bg-black flex items-center justify-center text-white text-[10px] font-bold", 
                    msg.senderId === profile?.userId ? "bg-zinc-700" : "bg-black"
                  )}>
                    {msg.senderName?.charAt(0) || 'U'}
                  </div>
                  <div className={cn("flex flex-col", msg.senderId === profile?.userId ? "items-end" : "items-start")}>
                     <div className="flex items-baseline gap-2 mb-1">
                        <span className="text-[10px] font-bold uppercase italic serif">{msg.senderName}</span>
                        <span className="text-[8px] font-mono text-zinc-400">{msg.createdAt?.toDate?.() ? format(msg.createdAt.toDate(), 'HH:mm') : '...'}</span>
                     </div>
                     <div className={cn(
                       "p-3 text-sm border",
                       msg.senderId === profile?.userId 
                        ? "bg-white border-black text-black" 
                        : "bg-zinc-900 border-zinc-900 text-white"
                     )}>
                        {msg.text}
                     </div>
                  </div>
               </div>
             ))}
             <div ref={scrollRef} />
          </div>

          <form onSubmit={handleSend} className="p-4 bg-white border-t border-zinc-200">
             <div className="flex gap-2">
                <input 
                  type="text" 
                  value={inputValue}
                  onChange={e => setInputValue(e.target.value)}
                  placeholder={`Message #${activeChannel}`}
                  className="flex-1 border border-zinc-200 px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-black"
                />
                <button 
                  type="submit"
                  className="bg-black text-white p-2 hover:bg-zinc-800 transition-colors"
                >
                   <Send size={20} />
                </button>
             </div>
          </form>
       </div>
    </div>
  );
};
