import React, { useEffect, useState } from 'react';
import api from '../api';

export default function ChatPage({ nav, conversationId }) {
  const [conv, setConv] = useState(null);
  const [text, setText] = useState('');

  useEffect(() => {
    api.get(`/api/conversations/${conversationId}`).then(r => setConv(r.data.data)).catch(console.error);
  }, [conversationId]);

  const send = async (e) => {
    e.preventDefault();
    if (!text.trim() || !conv) return;
    await api.post('/api/conversations/send', { businessId: conv.businessId, phoneNumber: conv.phoneNumber, text: text.trim() });
    setText('');
    const r = await api.get(`/api/conversations/${conversationId}`);
    setConv(r.data.data);
  };

  if (!conv) return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <div className="w-6 h-6 border-2 border-brand-600 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col max-w-2xl mx-auto">
      <div className="flex items-center gap-4 px-5 py-4 border-b border-white/5 bg-gray-900">
        <button onClick={() => nav('dashboard')} className="text-gray-400 hover:text-white transition text-sm">← Back</button>
        <div className="font-mono text-sm text-white">{conv.phoneNumber}</div>
        <div className="text-xs text-gray-500 ml-auto">{conv.messages?.length} messages</div>
      </div>
      <div className="flex-1 overflow-y-auto p-5 space-y-3">
        {conv.messages?.map((m, i) => (
          <div key={i} className={`flex ${m.sender === 'user' ? 'justify-start' : 'justify-end'}`}>
            <div className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-sm whitespace-pre-wrap leading-relaxed ${
              m.sender === 'user'     ? 'bg-gray-800 text-gray-200 rounded-bl-none' :
              m.sender === 'bot'      ? 'bg-brand-600/20 text-brand-100 border border-brand-600/20 rounded-br-none' :
                                        'bg-green-600/20 text-green-100 border border-green-600/20 rounded-br-none'
            }`}>
              <div className="text-xs text-gray-500 mb-1">{m.sender === 'user' ? '👤 Customer' : m.sender === 'bot' ? '🤖 Bot' : '💼 You'}</div>
              {m.text}
              <div className="text-xs text-gray-600 mt-1.5">{new Date(m.timestamp).toLocaleTimeString('en-IN', { timeStyle: 'short' })}</div>
            </div>
          </div>
        ))}
      </div>
      <form onSubmit={send} className="px-5 py-4 border-t border-white/5 bg-gray-900 flex gap-3">
        <input value={text} onChange={e => setText(e.target.value)} placeholder="Send a message as business..."
          className="flex-1 bg-gray-800 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-brand-500" />
        <button type="submit" className="px-5 py-2.5 bg-brand-600 hover:bg-brand-500 rounded-xl text-sm font-semibold text-white transition">Send</button>
      </form>
    </div>
  );
}
