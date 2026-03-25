import React from 'react';

const ZMark = () => (
  <img src="/Zolilo_logo.jpg.jpeg" alt="Zolilo" className="w-9 h-9 rounded" />
);

const features = [
  { icon: '⚡', title: 'Instant Automation', desc: 'Auto-reply to WhatsApp messages 24/7 with smart flow logic.' },
  { icon: '🏢', title: 'Multi-Business', desc: 'Manage guest houses, salons, restaurants — all in one dashboard.' },
  { icon: '💬', title: 'Live Conversations', desc: 'Real-time inbox with chat history and manual reply support.' },
  { icon: '📊', title: 'Analytics', desc: 'Track conversations, customer count, and engagement.' },
  { icon: '🤖', title: 'AI Flow Builder', desc: 'Drag-and-drop flow design with AI suggestions for answers and routing.' },
  { icon: '🛍️', title: 'Industry Templates', desc: 'Pre-built templates for ecommerce, clinics, gyms, cafes, and more.' },
  { icon: '🌐', title: 'Omni-Channel', desc: 'Designed for WhatsApp first, with a vision for multi-platform chatbot support.' },
  { icon: '📈', title: 'Smart Insights', desc: 'Auto tagging, predicted intent, and performance metrics like Com.bot.' },
  { icon: '🔒', title: 'Secure & Reliable', desc: 'JWT auth, encrypted passwords, and Meta-compliant API usage.' },
];

export default function Landing({ nav }) {
  return (
    <div className="min-h-screen bg-gray-950 text-white font-sans">
      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-white/5">
        <div className="flex items-center gap-3">
          <ZMark />
          <span className="text-xl font-bold tracking-tight">Zolilo</span>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => nav('privacy')} className="text-sm text-gray-400 hover:text-white transition">Privacy</button>
          <button onClick={() => nav('terms')}   className="text-sm text-gray-400 hover:text-white transition">Terms</button>
          <button onClick={() => nav('auth')}    className="px-4 py-2 text-sm font-semibold bg-brand-600 hover:bg-brand-500 rounded-lg transition">
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero */}
      <div className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-600/15 border border-brand-600/30 text-brand-300 text-xs font-semibold mb-8 uppercase tracking-widest">
          Meta WhatsApp Cloud API
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-tight mb-6">
          Optimize your business presence<br />
          <span className="text-brand-400">with Google Business Profile</span>
        </h1>
        <p className="text-lg text-gray-400 max-w-xl mx-auto mb-10 leading-relaxed">
          Zolilo helps small businesses grow with Google Business Profile optimization, automated messaging workflows, and intelligent customer engagement.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button onClick={() => nav('auth')} className="px-7 py-3 bg-brand-600 hover:bg-brand-500 rounded-xl font-semibold text-white transition text-base">
            Start Free Demo →
          </button>
          <button onClick={() => nav('auth')} className="px-7 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-semibold text-white transition text-base">
            View Dashboard
          </button>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-5xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {features.map(f => (
            <div key={f.title} className="bg-gray-900 border border-white/5 rounded-2xl p-6 hover:border-brand-600/30 transition">
              <div className="text-2xl mb-3">{f.icon}</div>
              <div className="font-bold text-white mb-1">{f.title}</div>
              <div className="text-sm text-gray-400 leading-relaxed">{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Grexa-style product section */}
      <div className="max-w-5xl mx-auto px-6 pb-16">
        <h2 className="text-2xl font-bold text-center mb-6">Workspace Features Inspired by Grexa & Com.bot</h2>
        <p className="text-center text-gray-400 max-w-2xl mx-auto mb-8">
          Fast setup controls, AI-recommended process flows, and a near-production dashboard experience for any small business.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: '🧩', title: 'Drag & Drop Builder', desc: 'Visual flow wiring for intents, messages and action steps.' },
            { icon: '✨', title: 'AI Prompt Assistant', desc: 'Generate replies and nurture sequences from quick prompts.' },
            { icon: '🧪', title: 'Simulation Sandbox', desc: 'Test bot interactions in a safe preview environment.' },
            { icon: '🚀', title: 'One-Click Deploy', desc: 'Publish updates instantly across your WhatsApp business number.' },
          ].map(item => (
            <div key={item.title} className="bg-gray-900 border border-white/5 rounded-2xl p-5 hover:border-brand-600/30 transition">
              <div className="text-2xl mb-2">{item.icon}</div>
              <div className="font-bold text-white mb-1">{item.title}</div>
              <div className="text-sm text-gray-400">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Demo flows */}
      <div className="max-w-5xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-center mb-10">Ready-made industry flows</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { emoji: '🌿', name: 'Guest House', steps: ['Hi → Welcome', 'Book Room / Enquiry', 'Room Type Selection', 'Date Input', 'Booking Confirmed ✓'] },
            { emoji: '💇', name: 'Salon',       steps: ['Hi → Welcome', 'Choose Service', 'Select Date', 'Pick Time Slot', 'Appointment Confirmed ✓'] },
            { emoji: '🛒', name: 'Ecommerce',   steps: ['Hi → Welcome', 'Product Catalog', 'Cart / Checkout', 'Order Tracking', 'Support Ticket'] },
            { emoji: '🏥', name: 'Clinics',     steps: ['Hi → Welcome', 'Service Selection', 'Book Appointment', 'Confirm Doctor', 'Reminder Sent'] },
            { emoji: '🏋️', name: 'Gyms',        steps: ['Hi → Welcome', 'Membership Plans', 'Class Booking', 'Trainer Match', 'Session Reminder'] },
            { emoji: '☕', name: 'Cafe',        steps: ['Hi → Welcome', 'Menu Browse', 'Place Order', 'Pickup/Delivery', 'Loyalty Rewards'] },
          ].map(flow => (
            <div key={flow.name} className="bg-gray-900 border border-white/5 rounded-2xl p-6 hover:border-brand-600/30 hover:-translate-y-0.5 transform transition">
              <div className="text-3xl mb-2">{flow.emoji}</div>
              <div className="font-bold text-lg mb-4">{flow.name} Flow</div>
              <div className="space-y-2">
                {flow.steps.map((s, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm">
                    <div className="w-5 h-5 rounded-full bg-brand-600/20 border border-brand-600/40 text-brand-400 text-xs flex items-center justify-center font-bold flex-shrink-0">{i + 1}</div>
                    <span className={i === flow.steps.length - 1 ? 'text-green-400 font-semibold' : 'text-gray-300'}>{s}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/5 px-8 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <ZMark /><span>© 2026 Zolilo. Built on Meta WhatsApp Cloud API.</span>
        </div>
        <div className="flex gap-4 text-sm text-gray-500">
          <button onClick={() => nav('privacy')} className="hover:text-white transition">Privacy</button>
          <button onClick={() => nav('terms')}   className="hover:text-white transition">Terms</button>
        </div>
      </footer>
    </div>
  );
}
