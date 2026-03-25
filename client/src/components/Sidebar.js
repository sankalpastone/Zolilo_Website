import React from 'react';
import { useAuth } from '../context/AuthContext';

const ZMark = () => (
  <img src="/Zolilo_logo.jpg.jpeg" alt="Zolilo" className="w-7 h-7 rounded" />
);

export default function Sidebar({ nav, current, items }) {
  const { user, logout } = useAuth();
  return (
    <aside className="w-56 min-w-[14rem] bg-gray-900 border-r border-white/5 flex flex-col h-screen sticky top-0">
      <div className="flex items-center gap-2.5 px-5 py-5 border-b border-white/5">
        <ZMark />
        <div>
          <div className="font-bold text-white text-base leading-none">Zolilo</div>
          <div className="text-xs text-gray-500 mt-0.5 uppercase tracking-wider">Platform</div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {items.map(item => (
          <button key={item.id} onClick={() => nav(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
              current === item.id
                ? 'bg-brand-600/15 text-brand-300 border border-brand-600/20'
                : 'text-gray-400 hover:bg-white/5 hover:text-white'
            }`}>
            <span className="text-base">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="px-4 py-4 border-t border-white/5">
        <div className="flex items-center gap-2.5 mb-3 px-1">
          <div className="w-7 h-7 rounded-full bg-brand-600/30 flex items-center justify-center text-xs font-bold text-brand-300">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div className="min-w-0">
            <div className="text-xs font-semibold text-white truncate">{user?.name}</div>
            <div className="text-xs text-gray-500 capitalize">{user?.role}</div>
          </div>
        </div>
        <button onClick={logout}
          className="w-full text-xs text-gray-500 hover:text-red-400 transition py-1.5 rounded-lg hover:bg-red-400/5">
          Sign out
        </button>
      </div>
    </aside>
  );
}
