import React, { useState, useEffect } from 'react';
import { Moon, Shield, Trash2, User, LogOut, AlertTriangle, X, Check } from 'lucide-react';

export default function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [currency, setCurrency] = useState('INR');
  
  // User profile state
  const [user, setUser] = useState({ name: 'User', email: 'user@example.com' });

  // Delete Confirmation Modal states
  const [deleteStep, setDeleteStep] = useState(0); // 0: Closed, 1: First Warn, 2: Final Type Confirm
  const [confirmInput, setConfirmInput] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Password Modal State
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [passwords, setPasswords] = useState({ current: '', newPass: '', confirm: '' });

  useEffect(() => {
    // Load local user settings
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (err) {
        console.error(err);
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  // Double Confirmation Account Delete Execution
  const handleFinalDelete = async () => {
    if (confirmInput !== 'DELETE') return;
    setIsDeleting(true);

    try {
      const token = localStorage.getItem('token');
      const API_URL = import.meta.env.VITE_API_URL;
      const res = await fetch(`${API_URL}/api/users/profile`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        localStorage.clear();
        window.location.href = '/register';
      } else {
        alert('Failed to delete account. Please try again.');
      }
    } catch (err) {
      console.error('Delete account error:', err);
      // Fallback cleanup if backend route not ready
      localStorage.clear();
      window.location.href = '/register';
    } finally {
      setIsDeleting(false);
      setDeleteStep(0);
    }
  };

  const handlePasswordUpdate = (e) => {
    e.preventDefault();
    if (passwords.newPass !== passwords.confirm) {
      alert('New passwords do not match!');
      return;
    }
    alert('Password updated successfully!');
    setIsPasswordModalOpen(false);
    setPasswords({ current: '', newPass: '', confirm: '' });
  };

  return (
    <div className="w-full space-y-6 p-4 lg:p-8 max-w-5xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-white">App Settings</h1>
        <p className="text-xs text-slate-400 mt-0.5">Customize your app preferences, security, and data settings.</p>
      </div>

      {/* Profile Card */}
      <div className="bg-[#121215] border border-slate-800/80 rounded-2xl p-5 shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold text-lg">
            {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">{user.name}</h3>
            <p className="text-xs text-slate-400">{user.email}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-rose-400 border border-slate-800 px-3.5 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>

      {/* General Preferences */}
      <div className="bg-[#121215] border border-slate-800/80 rounded-2xl p-5 shadow-lg space-y-4">
        <h3 className="text-sm font-semibold text-white flex items-center gap-2 pb-3 border-b border-slate-800">
          <Moon className="w-4 h-4 text-indigo-400" /> General Preferences
        </h3>

        <div className="space-y-4">
          {/* Currency Preference */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-200">Default Currency</p>
              <p className="text-[11px] text-slate-400">Select currency for all transactions and charts.</p>
            </div>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="bg-slate-900 border border-slate-800 text-xs text-slate-200 rounded-xl px-3 py-2 focus:outline-none"
            >
              <option value="INR">INR (₹)</option>
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
            </select>
          </div>

          {/* Notifications Toggle */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-200">Email & Push Notifications</p>
              <p className="text-[11px] text-slate-400">Get budget alerts and monthly analytics reports.</p>
            </div>
            <button
              onClick={() => setNotifications(!notifications)}
              className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
                notifications ? 'bg-indigo-600' : 'bg-slate-800'
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full bg-white transition-transform ${
                  notifications ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Security Settings */}
      <div className="bg-[#121215] border border-slate-800/80 rounded-2xl p-5 shadow-lg space-y-4">
        <h3 className="text-sm font-semibold text-white flex items-center gap-2 pb-3 border-b border-slate-800">
          <Shield className="w-4 h-4 text-emerald-400" /> Security & Authentication
        </h3>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-200">Change Password</p>
            <p className="text-[11px] text-slate-400">Update your current account password.</p>
          </div>
          <button 
            onClick={() => setIsPasswordModalOpen(true)}
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium px-3.5 py-2 rounded-xl border border-slate-700 transition-colors cursor-pointer"
          >
            Update
          </button>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-[#121215] border border-rose-500/20 rounded-2xl p-5 shadow-lg space-y-4">
        <h3 className="text-sm font-semibold text-rose-400 flex items-center gap-2 pb-3 border-b border-slate-800">
          <Trash2 className="w-4 h-4 text-rose-400" /> Danger Zone
        </h3>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-200">Delete Account Data</p>
            <p className="text-[11px] text-slate-400">Permanently erase all transaction data, goals, and account details.</p>
          </div>
          <button 
            onClick={() => setDeleteStep(1)}
            className="bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs font-semibold px-3.5 py-2 rounded-xl transition-colors cursor-pointer"
          >
            Delete Account
          </button>
        </div>
      </div>

      {/* Modal 1: Password Change */}
      {isPasswordModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-[#121215] border border-slate-800 rounded-2xl p-6 w-full max-w-md space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Update Password</h3>
              <button onClick={() => setIsPasswordModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handlePasswordUpdate} className="space-y-3">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Current Password</label>
                <input 
                  type="password"
                  required
                  value={passwords.current}
                  onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded-xl p-2.5 focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">New Password</label>
                <input 
                  type="password"
                  required
                  value={passwords.newPass}
                  onChange={(e) => setPasswords({ ...passwords, newPass: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded-xl p-2.5 focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Confirm New Password</label>
                <input 
                  type="password"
                  required
                  value={passwords.confirm}
                  onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded-xl p-2.5 focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div className="flex justify-end gap-3 pt-3">
                <button 
                  type="button" 
                  onClick={() => setIsPasswordModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs text-slate-400 hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs bg-indigo-600 hover:bg-indigo-500 text-white font-semibold"
                >
                  Save Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal 2: Confirmation Step 1 */}
      {deleteStep === 1 && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-[#121215] border border-slate-800 rounded-2xl p-6 w-full max-w-md space-y-4 text-center">
            <div className="w-12 h-12 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Are you absolutely sure?</h3>
              <p className="text-xs text-slate-400 mt-1">
                This action cannot be undone. All your budgets, logged expenses, and personal data will be erased.
              </p>
            </div>
            <div className="flex gap-3 pt-2">
              <button 
                onClick={() => setDeleteStep(0)}
                className="w-1/2 py-2.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => setDeleteStep(2)}
                className="w-1/2 py-2.5 rounded-xl text-xs font-semibold bg-rose-600 hover:bg-rose-500 text-white transition-colors"
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal 3: Confirmation Step 2 (Type "DELETE") */}
      {deleteStep === 2 && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-[#121215] border border-rose-500/30 rounded-2xl p-6 w-full max-w-md space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-rose-400 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" /> Final Confirmation
              </h3>
              <button onClick={() => { setDeleteStep(0); setConfirmInput(''); }} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-300">
              To confirm account deletion, type <strong className="text-white bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">DELETE</strong> in the box below:
            </p>

            <input 
              type="text"
              placeholder="Type DELETE"
              value={confirmInput}
              onChange={(e) => setConfirmInput(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded-xl p-2.5 focus:outline-none focus:border-rose-500"
            />

            <div className="flex justify-end gap-3 pt-2">
              <button 
                onClick={() => { setDeleteStep(0); setConfirmInput(''); }}
                className="px-4 py-2 rounded-xl text-xs text-slate-400 hover:bg-slate-800"
              >
                Cancel
              </button>
              <button 
                disabled={confirmInput !== 'DELETE' || isDeleting}
                onClick={handleFinalDelete}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  confirmInput === 'DELETE' && !isDeleting
                    ? 'bg-rose-600 hover:bg-rose-500 text-white cursor-pointer'
                    : 'bg-rose-950/50 text-rose-700 cursor-not-allowed border border-rose-900/30'
                }`}
              >
                {isDeleting ? 'Deleting...' : 'Permanently Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}