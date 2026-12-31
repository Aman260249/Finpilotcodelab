import React, { useState, useEffect, useRef } from 'react';
import { Search, Bell, Menu, X } from 'lucide-react';

export default function Header({ onMenuClick, onSearch }) {
  const [user, setUser] = useState({ name: 'Aman Sharma' });
  const [searchTerm, setSearchTerm] = useState('');
  const searchInputRef = useRef(null);

  // 1. Dynamic User Sync from LocalStorage & Event Listener
  useEffect(() => {
    const loadUserData = () => {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser));
        } catch (err) {
          console.error('Failed to parse user data:', err);
        }
      }
    };

    loadUserData();

    // Listen to custom storage event for instant update across components
    window.addEventListener('storage', loadUserData);
    window.addEventListener('userProfileUpdated', loadUserData);

    return () => {
      window.removeEventListener('storage', loadUserData);
      window.removeEventListener('userProfileUpdated', loadUserData);
    };
  }, []);

  // 2. Keyboard Shortcut (Ctrl + K / Cmd + K) for Search
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Handle Dynamic Search Input
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    if (onSearch) {
      onSearch(value);
    }
  };

  const clearSearch = () => {
    setSearchTerm('');
    if (onSearch) onSearch('');
  };

  // User Name Initials calculation
  const getInitial = (name) => {
    if (!name) return 'A';
    return name.trim().charAt(0).toUpperCase();
  };

  return (
    <header className="flex items-center justify-between px-4 lg:px-8 py-3 bg-[#121215] sticky top-0 z-30 border-b border-slate-800/50">
      <div className="flex items-center gap-4">
        {/* Mobile & Tablet Menu Button */}
        <button 
          onClick={onMenuClick}
          className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800/50 lg:hidden cursor-pointer"
          aria-label="Open Menu"
        >
          <Menu className="w-6 h-6" />
        </button>
        <h1 className="text-xl md:text-2xl font-bold text-white tracking-tight">Dashboard</h1>
      </div>

      {/* Right Search & Profile Bar */}
      <div className="flex items-center gap-3 sm:gap-4">
        {/* Dynamic Search Input */}
        <div className="relative hidden sm:block w-64 md:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            ref={searchInputRef}
            type="text"
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="Search anything..."
            className="w-full bg-[#121215] text-sm text-slate-200 placeholder-slate-500 pl-10 pr-16 py-2 rounded-xl border border-slate-800 focus:outline-none focus:border-indigo-500 transition-colors"
          />
          {searchTerm ? (
            <button 
              onClick={clearSearch} 
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <kbd className="absolute right-3 top-1/2 -translate-y-1/2 bg-slate-800 text-[10px] text-slate-400 px-1.5 py-0.5 rounded-md border border-slate-700 font-mono">
              Ctrl + K
            </kbd>
          )}
        </div>

        {/* Notifications Icon */}
        <button className="relative p-2.5 rounded-xl bg-[#121215] border border-slate-800/80 text-slate-400 hover:text-white hover:border-slate-700 transition-colors cursor-pointer">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-500 rounded-full ring-2 ring-[#121215]" />
        </button>

        {/* Dynamic User Profile Info */}
        <div className="flex items-center gap-3 pl-2">
          <div className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-white shadow-md shadow-indigo-600/30">
            {getInitial(user.name)}
          </div>
          <span className="hidden md:inline-block text-sm font-medium text-slate-200">
            {user.name || 'Aman Sharma'}
          </span>
        </div>
      </div>
    </header>
  );
}