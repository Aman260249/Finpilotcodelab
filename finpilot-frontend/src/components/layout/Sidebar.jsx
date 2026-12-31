import React from 'react';
import { 
  LayoutDashboard, 
  Receipt, 
  BarChart2, 
  PieChart, 
  Target, 
  Bot, 
  User, 
  Settings, 
  Moon, 
  X,
  LogOut 
} from 'lucide-react';

const navItems = [
  { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', name: 'Transactions', icon: Receipt },
  { id: 'analytics', name: 'Analytics', icon: BarChart2 },
  { id: 'budget', name: 'Budget', icon: PieChart },
  { id: 'goals', name: 'Goals', icon: Target },
  { id: 'ai-assistant', name: 'AI Assistant', icon: Bot },
  { id: 'profile', name: 'Profile', icon: User },
  { id: 'settings', name: 'Settings', icon: Settings },
];

export default function Sidebar({ 
  isOpen = false, 
  setIsOpen = () => {}, 
  activeTab = 'dashboard', 
  setActiveTab = () => {},
  onLogout = () => {},
  user = null
})  {
  const firstLetter = user?.name ? user.name.charAt(0).toUpperCase() : 'U';

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs z-40 lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed lg:sticky top-0 left-0 z-50 h-screen w-64 shrink-0 bg-[#121215] border-r border-slate-800/80 p-4 flex flex-col justify-between
        transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
        lg:translate-x-0
      `}>
        <div>
          {/* Logo Header */}
          <div className="flex items-center justify-between px-2 py-2 mb-6">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-600 p-2 rounded-xl shadow-md shadow-indigo-600/30">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white tracking-wide">FinPilot AI</span>
            </div>
            <button 
              onClick={() => setIsOpen(false)} 
              className="lg:hidden text-slate-400 hover:text-white p-1 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    if (window.innerWidth < 1024) setIsOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 shadow-xs'
                      : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.name}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom User & Logout Section */}
        <div className="space-y-3 pt-3 border-t border-slate-800/80">
          {/* <button className="flex items-center justify-between w-full px-3 py-2 rounded-xl text-xs text-slate-400 hover:bg-slate-800/50 transition-colors">
            <div className="flex items-center gap-2.5">
              <Moon className="w-4 h-4" />
              <span>Dark Mode</span>
            </div>
            <span className="text-[10px] text-slate-500">▼</span>
          </button> */}

          {/* Dynamic User Profile Card */}
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/90 border border-slate-800/80">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-xs text-white shrink-0 shadow-md shadow-indigo-600/20">
                {firstLetter}
              </div>
              <div className="text-left overflow-hidden">
                <p className="text-xs font-semibold text-white truncate">{user?.name || 'User'}</p>
                <p className="text-[10px] text-slate-400 truncate">{user?.email || 'Logged In'}</p>
              </div>
            </div>

            {/* Logout Action Button */}
            <button
              onClick={onLogout}
              title="Log Out"
              className="text-slate-400 hover:text-rose-400 p-1.5 hover:bg-rose-500/10 rounded-lg transition-colors cursor-pointer shrink-0"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}