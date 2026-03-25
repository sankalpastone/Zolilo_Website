import React, { useEffect, useState, useCallback } from 'react';
import { io } from 'socket.io-client';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';
import api from '../api';

const NAV = [
  { id: 'dashboard',  icon: '⬡', label: 'Dashboard' },
  { id: 'convs',      icon: '💬', label: 'Conversations' },
  { id: 'optimizer',  icon: '🔍', label: 'Optimizer' },
  { id: 'settings',   icon: '⚙', label: 'Settings' },
];

const Stat = ({ label, value, color }) => (
  <div className="bg-gray-900 border border-white/5 rounded-2xl p-5 relative overflow-hidden">
    <div className={`absolute top-0 left-0 right-0 h-0.5 ${color}`} />
    <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">{label}</div>
    <div className="text-3xl font-extrabold text-white">{value ?? 0}</div>
  </div>
);

export default function BusinessDash({ nav }) {
  const { user } = useAuth();
  const [page,      setPage]      = useState('dashboard');
  const [businesses, setBizs]     = useState([]);
  const [selBiz,    setSelBiz]    = useState(null);
  const [convs,     setConvs]     = useState([]);
  const [stats,     setStats]     = useState(null);
  const [selConv,   setSelConv]   = useState(null);
  const [newBiz,    setNewBiz]    = useState({ name: '', category: 'guest_house' });
  const [sendPhone, setSendPhone] = useState('');
  const [sendText,  setSendText]  = useState('');
  const [toast,     setToast]     = useState('');

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3000); };

  const loadBizs = useCallback(() => {
    api.get('/api/businesses').then(r => {
      setBizs(r.data.data);
      if (!selBiz && r.data.data[0]) setSelBiz(r.data.data[0]);
    }).catch(console.error);
  }, []);

  useEffect(() => { loadBizs(); }, [loadBizs]);

  useEffect(() => {
    if (!selBiz) return;
    api.get(`/api/conversations?businessId=${selBiz._id}`).then(r => setConvs(r.data.data)).catch(console.error);
    api.get(`/api/conversations/stats/${selBiz._id}`).then(r => setStats(r.data.data)).catch(console.error);

    // Socket.io real-time
    const socket = io(process.env.REACT_APP_API_URL || 'http://localhost:5000');
    socket.emit('join', selBiz._id);
    socket.on('new_message', () => {
      api.get(`/api/conversations?businessId=${selBiz._id}`).then(r => setConvs(r.data.data));
    });
    return () => socket.disconnect();
  }, [selBiz]);

  const createBiz = async (e) => {
    e.preventDefault();
    try {
      await api.post('/api/businesses', newBiz);
      setNewBiz({ name: '', category: 'guest_house' });
      loadBizs();
      showToast('Business created!');
    } catch (err) { showToast(err.response?.data?.error || 'Failed'); }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!selBiz || !sendPhone || !sendText) return;
    try {
      await api.post('/api/conversations/send', { businessId: selBiz._id, phoneNumber: sendPhone, text: sendText });
      setSendText('');
      showToast('Message sent!');
      api.get(`/api/conversations?businessId=${selBiz._id}`).then(r => setConvs(r.data.data));
    } catch (err) { showToast(err.response?.data?.error || 'Send failed'); }
  };

  const fmt = d => new Date(d).toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' });

  const pageNav = (id) => {
    if (id === 'optimizer') { nav('optimizer'); return; }
    setPage(id);
  };

  return (
    <div className="flex min-h-screen bg-gray-950">
      <Sidebar nav={pageNav} current={page} items={NAV} />
      <main className="flex-1 p-8 overflow-y-auto">

        {/* Business selector */}
        {businesses.length > 1 && (
          <div className="flex gap-2 mb-6 flex-wrap">
            {businesses.map(b => (
              <button key={b._id} onClick={() => setSelBiz(b)}
                className={`px-3 py-1.5 text-sm rounded-lg border transition font-medium ${selBiz?._id === b._id ? 'bg-brand-600/20 border-brand-600/40 text-brand-300' : 'border-white/10 text-gray-400 hover:text-white'}`}>
                {b.category === 'guest_house' ? '🌿' : '💇'} {b.name}
              </button>
            ))}
          </div>
        )}

        {/* Dashboard */}
        {page === 'dashboard' && (
          <>
            <div className="mb-7">
              <h1 className="text-xl font-bold text-white">{selBiz?.name || 'Dashboard'}</h1>
              <p className="text-gray-500 text-sm mt-1">
                {selBiz ? (selBiz.category === 'guest_house' ? '🌿 Guest House' : '💇 Salon') : 'Select a business'}
              </p>
            </div>

            {selBiz ? (
              <>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                  <Stat label="Conversations" value={stats?.total}     color="bg-brand-600" />
                  <Stat label="Customers"     value={stats?.customers} color="bg-green-500" />
                  <Stat label="Recent Chats"  value={convs.length}     color="bg-amber-500" />
                </div>

                {/* Recent conversations */}
                <div className="bg-gray-900 border border-white/5 rounded-2xl overflow-hidden mb-6">
                  <div className="px-5 py-4 border-b border-white/5">
                    <h2 className="text-sm font-semibold text-white">Recent Conversations</h2>
                  </div>
                  {convs.length === 0
                    ? <div className="text-center py-12 text-gray-600 text-sm">No conversations yet. Send "hi" to your WhatsApp number.</div>
                    : convs.slice(0, 6).map(c => (
                      <div key={c._id} onClick={() => { setSelConv(c); setPage('convs'); }}
                        className="flex items-center gap-4 px-5 py-3.5 border-b border-white/5 hover:bg-white/3 cursor-pointer transition">
                        <div className="w-9 h-9 rounded-full bg-brand-600/20 flex items-center justify-center text-sm font-bold text-brand-400 flex-shrink-0">
                          {c.phoneNumber?.slice(-2)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-white font-mono">{c.phoneNumber}</div>
                          <div className="text-xs text-gray-500 truncate">{c.messages?.slice(-1)[0]?.text || 'No messages'}</div>
                        </div>
                        <div className="text-xs text-gray-600">{fmt(c.lastMessage)}</div>
                      </div>
                    ))
                  }
                </div>

                {/* Quick send */}
                <div className="bg-gray-900 border border-white/5 rounded-2xl p-5">
                  <h2 className="text-sm font-semibold text-white mb-4">Send Manual Message</h2>
                  <form onSubmit={handleSend} className="flex gap-3 flex-wrap">
                    <input value={sendPhone} onChange={e => setSendPhone(e.target.value)} placeholder="Phone (e.g. 919876543210)"
                      className="flex-1 min-w-48 bg-gray-800 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-brand-500" />
                    <input value={sendText} onChange={e => setSendText(e.target.value)} placeholder="Message"
                      className="flex-[2] min-w-48 bg-gray-800 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-brand-500" />
                    <button type="submit" className="px-4 py-2 bg-brand-600 hover:bg-brand-500 rounded-lg text-sm font-semibold text-white transition">
                      Send ⚡
                    </button>
                  </form>
                </div>
              </>
            ) : (
              <div className="text-center py-20 text-gray-600">Create a business to get started.</div>
            )}
          </>
        )}

        {/* Conversations */}
        {page === 'convs' && (
          <>
            <div className="mb-7">
              <h1 className="text-xl font-bold text-white">Conversations</h1>
              <p className="text-gray-500 text-sm mt-1">{convs.length} total</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {/* List */}
              <div className="md:col-span-2 bg-gray-900 border border-white/5 rounded-2xl overflow-hidden h-[70vh] flex flex-col">
                <div className="px-4 py-3 border-b border-white/5 text-xs text-gray-500 uppercase tracking-wider">All chats</div>
                <div className="flex-1 overflow-y-auto">
                  {convs.length === 0
                    ? <div className="text-center py-12 text-gray-600 text-sm">No conversations yet</div>
                    : convs.map(c => (
                      <div key={c._id} onClick={() => setSelConv(c)}
                        className={`flex items-center gap-3 px-4 py-3 border-b border-white/5 cursor-pointer transition ${selConv?._id === c._id ? 'bg-brand-600/10 border-l-2 border-l-brand-600' : 'hover:bg-white/3'}`}>
                        <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-xs font-bold text-gray-300 flex-shrink-0">
                          {c.phoneNumber?.slice(-2)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-mono text-white">{c.phoneNumber}</div>
                          <div className="text-xs text-gray-500 truncate">{c.messages?.slice(-1)[0]?.text}</div>
                        </div>
                      </div>
                    ))
                  }
                </div>
              </div>

              {/* Chat view */}
              <div className="md:col-span-3 bg-gray-900 border border-white/5 rounded-2xl flex flex-col h-[70vh]">
                {!selConv
                  ? <div className="flex-1 flex items-center justify-center text-gray-600 text-sm">Select a conversation</div>
                  : <>
                    <div className="px-5 py-3 border-b border-white/5">
                      <div className="font-mono text-sm text-white">{selConv.phoneNumber}</div>
                      <div className="text-xs text-gray-500">{selConv.messages?.length || 0} messages</div>
                    </div>
                    <div className="flex-1 overflow-y-auto p-4 space-y-2">
                      {selConv.messages?.map((m, i) => (
                        <div key={i} className={`flex ${m.sender === 'user' ? 'justify-start' : 'justify-end'}`}>
                          <div className={`max-w-[75%] rounded-xl px-3 py-2 text-sm whitespace-pre-wrap ${
                            m.sender === 'user'     ? 'bg-gray-800 text-gray-200' :
                            m.sender === 'bot'      ? 'bg-brand-600/20 text-brand-100 border border-brand-600/20' :
                                                      'bg-green-600/20 text-green-100 border border-green-600/20'
                          }`}>
                            <div className="text-xs text-gray-500 mb-1">{m.sender === 'user' ? '👤' : m.sender === 'bot' ? '🤖' : '💼'}</div>
                            {m.text}
                          </div>
                        </div>
                      ))}
                    </div>
                    {/* Send from chat */}
                    <form onSubmit={async e => {
                      e.preventDefault();
                      if (!sendText) return;
                      await api.post('/api/conversations/send', { businessId: selBiz._id, phoneNumber: selConv.phoneNumber, text: sendText });
                      setSendText('');
                      const r = await api.get(`/api/conversations/${selConv._id}`);
                      setSelConv(r.data.data);
                    }} className="px-4 py-3 border-t border-white/5 flex gap-2">
                      <input value={sendText} onChange={e => setSendText(e.target.value)} placeholder="Type a message..."
                        className="flex-1 bg-gray-800 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-brand-500" />
                      <button type="submit" className="px-4 py-2 bg-brand-600 hover:bg-brand-500 rounded-lg text-sm font-semibold text-white transition">Send</button>
                    </form>
                  </>
                }
              </div>
            </div>
          </>
        )}

        {/* Settings */}
        {page === 'settings' && (
          <>
            <div className="mb-7">
              <h1 className="text-xl font-bold text-white">Settings</h1>
              <p className="text-gray-500 text-sm mt-1">Manage your businesses</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Create business */}
              <div className="bg-gray-900 border border-white/5 rounded-2xl p-6">
                <h2 className="font-semibold text-white mb-5">Add New Business</h2>
                <form onSubmit={createBiz} className="space-y-4">
                  <div>
                    <label className="block text-xs text-gray-500 uppercase tracking-wider mb-1.5">Business Name</label>
                    <input value={newBiz.name} onChange={e => setNewBiz(b => ({ ...b, name: e.target.value }))} placeholder="e.g. SweetStay Guest House"
                      className="w-full bg-gray-800 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-brand-500" />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 uppercase tracking-wider mb-1.5">Category</label>
                    <select value={newBiz.category} onChange={e => setNewBiz(b => ({ ...b, category: e.target.value }))}
                      className="w-full bg-gray-800 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500">
                      <option value="guest_house">🌿 Guest House</option>
                      <option value="salon">💇 Salon</option>
                    </select>
                  </div>
                  <button type="submit" className="w-full py-2.5 bg-brand-600 hover:bg-brand-500 rounded-xl text-sm font-semibold text-white transition">
                    Create Business
                  </button>
                </form>
              </div>

              {/* Business list */}
              <div className="bg-gray-900 border border-white/5 rounded-2xl p-6">
                <h2 className="font-semibold text-white mb-5">Your Businesses ({businesses.length})</h2>
                <div className="space-y-3">
                  {businesses.map(b => (
                    <div key={b._id} className="flex items-center gap-3 bg-gray-800/50 rounded-xl px-4 py-3">
                      <span className="text-xl">{b.category === 'guest_house' ? '🌿' : '💇'}</span>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-white">{b.name}</div>
                        <div className="text-xs text-gray-500 capitalize">{b.category.replace('_', ' ')}</div>
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-xs bg-green-500/15 text-green-400">Active</span>
                    </div>
                  ))}
                  {businesses.length === 0 && <div className="text-sm text-gray-600 text-center py-4">No businesses yet</div>}
                </div>
              </div>
            </div>
          </>
        )}
      </main>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 bg-gray-800 border border-white/10 border-l-2 border-l-brand-600 rounded-xl px-4 py-3 text-sm text-white shadow-xl animate-bounce">
          {toast}
        </div>
      )}
    </div>
  );
}
