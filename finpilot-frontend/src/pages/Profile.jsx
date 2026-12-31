import React, { useState, useEffect } from 'react';
import { User, Mail, Wallet, CheckCircle } from 'lucide-react';

export default function Profile({ user }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setEmail(user.email || '');
    } else {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        try {
          const parsed = JSON.parse(storedUser);
          setName(parsed.name || '');
          setEmail(parsed.email || '');
        } catch (err) {
          console.error('Error parsing stored user data:', err);
        }
      }
    }
  }, [user]);

  const handleSave = (e) => {
    e.preventDefault();
    const updatedUser = { name, email };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const firstLetter = name ? name.charAt(0).toUpperCase() : 'U';

  return (
    <div className="w-full space-y-6 p-4 lg:p-8 max-w-5xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-white">User Profile</h1>
        <p className="text-xs text-slate-400 mt-0.5">Manage your personal information and account preferences.</p>
      </div>

      {/* Profile Card */}
      <div className="bg-[#121215] border border-slate-800/80 rounded-2xl p-6 shadow-lg flex flex-col sm:flex-row items-center gap-6">
        <div className="w-20 h-20 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-2xl text-white shadow-lg shadow-indigo-600/30 shrink-0">
          {firstLetter}
        </div>
        <div className="text-center sm:text-left space-y-1 overflow-hidden">
          <h2 className="text-lg font-bold text-white truncate">{name || 'User Name'}</h2>
          <p className="text-xs text-slate-400 flex items-center justify-center sm:justify-start gap-1.5 truncate">
            <Mail className="w-3.5 h-3.5 shrink-0" /> {email || 'user@example.com'}
          </p>
          <span className="inline-block bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-semibold px-2.5 py-0.5 rounded-full mt-2">
            Pro Plan Member
          </span>
        </div>
      </div>

      {/* Account Details & Settings Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Personal Details Form */}
        <div className="bg-[#121215] border border-slate-800/80 rounded-2xl p-5 shadow-lg space-y-4">
          <h3 className="text-sm font-semibold text-white flex items-center gap-2 pb-3 border-b border-slate-800">
            <User className="w-4 h-4 text-indigo-400" /> Personal Details
          </h3>
          <form onSubmit={handleSave} className="space-y-3">
            <div>
              <label className="block text-[11px] text-slate-400 mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 text-xs text-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:border-indigo-500 transition-colors"
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label className="block text-[11px] text-slate-400 mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 text-xs text-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:border-indigo-500 transition-colors"
                placeholder="Enter your email"
              />
            </div>
            <div className="flex items-center gap-3 pt-1">
              <button 
                type="submit"
                className="bg-brand-blue hover:opacity-90 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-colors cursor-pointer"
              >
                Save Changes
              </button>
              {saved && (
                <span className="text-emerald-400 text-xs flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5" /> Saved successfully!
                </span>
              )}
            </div>
          </form>
        </div>

        {/* Linked Accounts */}
        <div className="bg-[#121215] border border-slate-800/80 rounded-2xl p-5 shadow-lg space-y-4">
          <h3 className="text-sm font-semibold text-white flex items-center gap-2 pb-3 border-b border-slate-800">
            <Wallet className="w-4 h-4 text-emerald-400" /> Connected Accounts
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-slate-900/80 rounded-xl border border-slate-800">
              <span className="text-xs text-slate-300 font-medium">HDFC Bank (Primary)</span>
              <span className="text-[10px] text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded">Connected</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-slate-900/80 rounded-xl border border-slate-800">
              <span className="text-xs text-slate-300 font-medium">Paytm Wallet / UPI</span>
              <span className="text-[10px] text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded">Connected</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}