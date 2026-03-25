import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api';

export default function OptimizerPage({ nav }) {
  const { logout } = useAuth();
  const [form,   setForm]   = useState({ businessName: '', category: 'guest_house', keywords: '', location: '' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error,  setError]  = useState('');
  const [copied, setCopied] = useState('');

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const generate = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const r = await api.post('/api/optimizer', form);
      setResult(r.data.data);
    } catch (err) { setError(err.response?.data?.error || 'Failed to generate'); }
    finally { setLoading(false); }
  };

  const copy = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(''), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white font-sans">
      {/* Header */}
      <div className="flex items-center justify-between px-8 py-5 border-b border-white/5 bg-gray-900">
        <div className="flex items-center gap-3">
          <button onClick={() => nav('dashboard')} className="text-gray-500 hover:text-white transition text-sm">← Dashboard</button>
          <span className="text-gray-700">/</span>
          <span className="text-white font-semibold text-sm">Google Business Optimizer</span>
        </div>
        <button onClick={logout} className="text-xs text-gray-500 hover:text-red-400 transition">Sign out</button>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-10">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-600/15 border border-brand-600/30 text-brand-300 text-xs font-semibold mb-4 uppercase tracking-widest">
            🔍 Google Business
          </div>
          <h1 className="text-2xl font-bold text-white">Business Description Optimizer</h1>
          <p className="text-gray-400 text-sm mt-2">Generate an SEO-optimised Google Business Profile description for your client.</p>
        </div>

        {/* Form */}
        <div className="bg-gray-900 border border-white/5 rounded-2xl p-6 mb-6">
          <form onSubmit={generate} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-gray-500 uppercase tracking-wider mb-1.5">Business Name *</label>
                <input value={form.businessName} onChange={set('businessName')} placeholder="SweetStay Guest House"
                  className="w-full bg-gray-800 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-brand-500" />
              </div>
              <div>
                <label className="block text-xs text-gray-500 uppercase tracking-wider mb-1.5">Category</label>
                <select value={form.category} onChange={set('category')}
                  className="w-full bg-gray-800 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500">
                  <option value="guest_house">Guest House / Hotel</option>
                  <option value="salon">Salon / Beauty Parlour</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs text-gray-500 uppercase tracking-wider mb-1.5">Keywords * (comma separated)</label>
              <input value={form.keywords} onChange={set('keywords')} placeholder="affordable, luxury, family-friendly, WiFi, breakfast"
                className="w-full bg-gray-800 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-brand-500" />
            </div>
            <div>
              <label className="block text-xs text-gray-500 uppercase tracking-wider mb-1.5">Location (optional)</label>
              <input value={form.location} onChange={set('location')} placeholder="Mysuru, Karnataka"
                className="w-full bg-gray-800 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-brand-500" />
            </div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button type="submit" disabled={loading}
              className="w-full py-3 bg-brand-600 hover:bg-brand-500 disabled:opacity-50 rounded-xl font-semibold text-white transition flex items-center justify-center gap-2">
              {loading && <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
              Generate Optimised Content
            </button>
          </form>
        </div>

        {/* Results */}
        {result && (
          <div className="space-y-4">
            {[
              { label: 'SEO Title', key: 'title', value: result.title },
              { label: 'Business Description', key: 'description', value: result.description },
              { label: 'Tags / Keywords', key: 'tags', value: result.tags?.join(', ') },
            ].map(item => (
              <div key={item.key} className="bg-gray-900 border border-white/5 rounded-2xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="text-xs text-gray-500 uppercase tracking-wider">{item.label}</div>
                  <div className="flex items-center gap-3">
                    {item.key === 'description' && (
                      <span className="text-xs text-gray-600">{result.charCount} chars</span>
                    )}
                    <button onClick={() => copy(item.value, item.key)}
                      className="text-xs text-brand-400 hover:text-brand-300 transition">
                      {copied === item.key ? '✓ Copied!' : 'Copy'}
                    </button>
                  </div>
                </div>
                <p className="text-sm text-gray-200 leading-relaxed">{item.value}</p>
              </div>
            ))}
            <p className="text-xs text-gray-600 text-center">Copy and paste these into your Google Business Profile.</p>
          </div>
        )}
      </div>
    </div>
  );
}
