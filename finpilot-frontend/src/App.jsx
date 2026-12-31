import React, { useState, useEffect } from 'react';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import AiAssistant from './pages/AiAssistant';
import Analytics from './pages/Analytics';
import Budget from './pages/Budget';
import Goals from './pages/Goals';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import Login from './pages/Login';
import AIInsights from './components/dashboard/AIInsights';

export default function App() {
  const [user, setUser] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(true);

  // Check login state on initial render
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    if (storedUser && token) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (err) {
        console.error('Failed to parse user session', err);
      }
    }
    setLoading(false);
  }, []);

  // Defined Login Handler (Reset tab to dashboard on login)
  const handleLoginSuccess = (userData) => {
    setUser({ name: userData.name, email: userData.email });
    setActiveTab('dashboard'); // 👈 Login hote hi Dashboard load hoga
  };

  // Defined Logout Handler (Reset tab on logout)
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setActiveTab('dashboard'); // 👈 Logout hote hi tab state reset kar di
  };

  if (loading) return null;

  // Render Login Page if user is not authenticated
  if (!user) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="flex h-screen w-full bg-[#0b0f19] text-slate-100 font-sans overflow-hidden">
      {/* Sidebar with all required props */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={handleLogout}
        user={user}
      />

      {/* Right side Main Section */}
      <div className="flex-1 flex flex-col w-full min-w-0 overflow-hidden">
        <Header onMenuClick={() => setIsSidebarOpen(true)} user={user} />

        <main className="flex-1 overflow-y-auto p-4 lg:p-8 w-full">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'transactions' && <Transactions />}
          {activeTab === 'analytics' && <Analytics />}
          {activeTab === 'budget' && <Budget />}
          {activeTab === 'goals' && <Goals />}
          {activeTab === 'ai-assistant' && <AiAssistant />}
          {activeTab === 'profile' && <Profile user={user} />}
          {activeTab === 'settings' && <Settings />}
        </main>
      </div>
    </div>
  );
}