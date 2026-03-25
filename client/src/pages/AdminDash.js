import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../api';

const NAV = [
  { id: 'overview',   icon: '⬡', label: 'Overview' },
  { id: 'businesses', icon: '🏢', label: 'Businesses' },
  { id: 'users',      icon: '👥', label: 'Users' },
];

const Stat = ({ label, value, color }) => (
  <div className="bg-gray-900 border border-white/5 rounded-2xl p-5 relative overflow-hidden">
    <div className={`absolute top-0 left-0 right-0 h-0.5 ${color}`} />
    <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">{label}</div>
    <div className="text-3xl font-extrabold text-white">{value ?? 0}</div>
  </div>
);

export default function AdminDash({ nav }) {
  const [page,  setPage]  = useState('overview');
  const [stats, setStats] = useState(null);
  const [bizs,  setBizs]  = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    api.get('/api/admin/stats').then(r => setStats(r.data.data)).catch(console.error);
  }, []);

  useEffect(() => {
    if (page === 'businesses') api.get('/api/admin/businesses').then(r => setBizs(r.data.data)).catch(console.error);
    if (page === 'users')      api.get('/api/admin/users').then(r => setUsers(r.data.data)).catch(console.error);
  }, [page]);

  const fmt = d => new Date(d).toLocaleDateString('en-IN');

  return (
    <div className="flex min-h-screen bg-gray-950">
      <Sidebar nav={(id) => setPage(id)} current={page} items={NAV} />
      <main className="flex-1 p-8 overflow-y-auto">

        {page === 'overview' && (
          <>
            <div className="mb-7">
              <h1 className="text-xl font-bold text-white">Admin Overview</h1>
              <p className="text-gray-500 text-sm mt-1">Platform-wide metrics</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
              <Stat label="Total Businesses"   value={stats?.businesses}   color="bg-brand-600" />
              <Stat label="Business Owners"    value={stats?.users}         color="bg-purple-500" />
              <Stat label="Total Customers"    value={stats?.customers}     color="bg-green-500" />
              <Stat label="Conversations"      value={stats?.conversations} color="bg-amber-500" />
              <Stat label="Guest Houses"       value={stats?.guestHouses}   color="bg-teal-500" />
              <Stat label="Salons"             value={stats?.salons}        color="bg-pink-500" />
            </div>
            <div className="bg-gray-900 border border-white/5 rounded-2xl p-5">
              <div className="text-xs text-gray-500 uppercase tracking-wider mb-4">Category breakdown</div>
              {stats && (
                <div className="space-y-3">
                  {[{ label: 'Guest Houses', val: stats.guestHouses, total: stats.businesses, color: 'bg-teal-500' },
                    { label: 'Salons',        val: stats.salons,      total: stats.businesses, color: 'bg-pink-500' }].map(b => (
                    <div key={b.label}>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="text-gray-300">{b.label}</span>
                        <span className="text-gray-500">{b.val}/{b.total}</span>
                      </div>
                      <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                        <div className={`h-full ${b.color} rounded-full transition-all`}
                          style={{ width: b.total ? `${(b.val / b.total) * 100}%` : '0%' }} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {page === 'businesses' && (
          <>
            <div className="mb-7">
              <h1 className="text-xl font-bold text-white">All Businesses</h1>
              <p className="text-gray-500 text-sm mt-1">{bizs.length} registered</p>
            </div>
            <div className="bg-gray-900 border border-white/5 rounded-2xl overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-800/50">
                    {['Name', 'Category', 'Owner', 'Created'].map(h => (
                      <th key={h} className="text-left px-5 py-3 text-xs text-gray-500 uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bizs.length === 0 && (
                    <tr><td colSpan={4} className="text-center py-10 text-gray-600">No businesses yet</td></tr>
                  )}
                  {bizs.map(b => (
                    <tr key={b._id} className="border-t border-white/5 hover:bg-white/2 transition">
                      <td className="px-5 py-3 font-medium text-white">{b.name}</td>
                      <td className="px-5 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${b.category === 'guest_house' ? 'bg-teal-500/15 text-teal-400' : 'bg-pink-500/15 text-pink-400'}`}>
                          {b.category === 'guest_house' ? '🌿 Guest House' : '💇 Salon'}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-gray-400">{b.ownerId?.name || '—'}</td>
                      <td className="px-5 py-3 text-gray-500 font-mono text-xs">{fmt(b.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {page === 'users' && (
          <>
            <div className="mb-7">
              <h1 className="text-xl font-bold text-white">Business Owners</h1>
              <p className="text-gray-500 text-sm mt-1">{users.length} registered owners</p>
            </div>
            <div className="bg-gray-900 border border-white/5 rounded-2xl overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-800/50">
                    {['Name', 'Email', 'Joined'].map(h => (
                      <th key={h} className="text-left px-5 py-3 text-xs text-gray-500 uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {users.length === 0 && (
                    <tr><td colSpan={3} className="text-center py-10 text-gray-600">No owners yet</td></tr>
                  )}
                  {users.map(u => (
                    <tr key={u._id} className="border-t border-white/5 hover:bg-white/2 transition">
                      <td className="px-5 py-3 font-medium text-white">{u.name}</td>
                      <td className="px-5 py-3 text-gray-400">{u.email}</td>
                      <td className="px-5 py-3 text-gray-500 font-mono text-xs">{fmt(u.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
