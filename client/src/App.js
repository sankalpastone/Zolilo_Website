import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Landing       from './pages/Landing';
import AuthPage      from './pages/AuthPage';
import AdminDash     from './pages/AdminDash';
import BusinessDash  from './pages/BusinessDash';
import ChatPage      from './pages/ChatPage';
import OptimizerPage from './pages/OptimizerPage';
import Privacy       from './pages/Privacy';
import Terms         from './pages/Terms';

function Router() {
  const { user, loading } = useAuth();
  const [page, setPage]   = React.useState('landing');
  const [chatId, setChatId] = React.useState(null);

  if (loading) return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-brand-600 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  const nav = (p, extra) => { setPage(p); if (extra?.chatId) setChatId(extra.chatId); };

  if (page === 'privacy') return <Privacy onBack={() => nav('landing')} />;
  if (page === 'terms')   return <Terms   onBack={() => nav('landing')} />;
  if (page === 'landing' && !user) return <Landing nav={nav} />;
  if (!user) return <AuthPage nav={nav} />;

  if (user.role === 'admin')    return <AdminDash    nav={nav} />;
  if (page === 'chat' && chatId) return <ChatPage    nav={nav} conversationId={chatId} />;
  if (page === 'optimizer')     return <OptimizerPage nav={nav} />;
  return <BusinessDash nav={nav} />;
}

export default function App() {
  return <AuthProvider><Router /></AuthProvider>;
}
