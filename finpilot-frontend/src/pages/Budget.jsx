import React, { useState, useEffect } from 'react';
import { Plus, AlertCircle, Loader2, X } from 'lucide-react';

const CATEGORY_COLORS = {
  'Food & Dining': 'bg-amber-500',
  'Shopping': 'bg-rose-500',
  'Bills & Utilities': 'bg-blue-500',
  'Entertainment': 'bg-purple-500',
  'Savings': 'bg-emerald-500',
  'Other': 'bg-slate-500'
};

const DEFAULT_LIMITS = {
  'Food & Dining': 15000,
  'Shopping': 8000,
  'Bills & Utilities': 12000,
  'Entertainment': 6000,
};

export default function Budget() {
  const [budgets, setBudgets] = useState([]);
  const [limits, setLimits] = useState(DEFAULT_LIMITS);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [selectedCategory, setSelectedCategory] = useState('Food & Dining');
  const [customLimit, setCustomLimit] = useState('');

  useEffect(() => {
    fetchBudgets();
  }, [limits]);

  const fetchBudgets = async () => {
    const token = localStorage.getItem('token');
    try {
      const API_URL = import.meta.env.VITE_API_URL;
      const res = await fetch(`${API_URL}/api/transactions`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      
      if (res.ok) {
        // Compute spent amounts from real expense transactions
        const spentMap = data
          .filter((t) => t.type === 'expense')
          .reduce((acc, t) => {
            acc[t.category] = (acc[t.category] || 0) + Number(t.amount);
            return acc;
          }, {});

        // Merge spending with defined category limits
        const categoryList = Array.from(new Set([...Object.keys(limits), ...Object.keys(spentMap)]));
        
        const computedBudgets = categoryList.map((cat, idx) => ({
          id: idx + 1,
          category: cat,
          spent: spentMap[cat] || 0,
          limit: limits[cat] || 10000,
          color: CATEGORY_COLORS[cat] || 'bg-indigo-500'
        }));

        setBudgets(computedBudgets);
      }
    } catch (err) {
      console.error('Error fetching budget data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveBudget = (e) => {
    e.preventDefault();
    if (!customLimit || isNaN(customLimit)) return;

    setLimits((prev) => ({
      ...prev,
      [selectedCategory]: Number(customLimit)
    }));
    
    setIsModalOpen(false);
    setCustomLimit('');
  };

  if (loading) {
    return (
      <div className="w-full h-96 flex items-center justify-center text-indigo-400">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="w-full space-y-6 p-4 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white">Monthly Budgets</h1>
          <p className="text-xs text-slate-400 mt-0.5">Set category spending limits and monitor your limits in real-time.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-2 transition-colors cursor-pointer w-fit shadow-md shadow-indigo-600/30"
        >
          <Plus className="w-4 h-4" />
          <span>Set New Budget</span>
        </button>
      </div>

      {/* Budget Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {budgets.map((item) => {
          const percentage = item.limit > 0 ? Math.min(Math.round((item.spent / item.limit) * 100), 100) : 0;
          const isExceeded = item.spent > item.limit;

          return (
            <div key={item.id} className="bg-[#121215] border border-slate-800/80 rounded-2xl p-5 shadow-lg space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className={`w-3 h-3 rounded-full ${item.color}`} />
                  <h3 className="text-sm font-semibold text-white">{item.category}</h3>
                </div>
                {isExceeded && (
                  <span className="flex items-center gap-1 text-[10px] font-medium text-rose-400 bg-rose-500/10 border border-rose-500/20 px-2 py-0.5 rounded-md">
                    <AlertCircle className="w-3 h-3" /> Over Budget
                  </span>
                )}
              </div>

              {/* Amount Progress */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">Spent: <strong className="text-white">₹{item.spent.toLocaleString('en-IN')}</strong></span>
                  <span className="text-slate-400">Limit: <strong className="text-slate-300">₹{item.limit.toLocaleString('en-IN')}</strong></span>
                </div>
                <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-800">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${isExceeded ? 'bg-rose-500' : 'bg-indigo-500'}`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-slate-500">
                  <span>{percentage}% Used</span>
                  <span>₹{Math.max(item.limit - item.spent, 0).toLocaleString('en-IN')} Remaining</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal: Set New Budget */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-[#121215] border border-slate-800 rounded-2xl p-6 w-full max-w-md space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Set Budget Limit</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveBudget} className="space-y-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Select Category</label>
                <select 
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded-xl p-2.5 focus:outline-none focus:border-indigo-500"
                >
                  <option value="Food & Dining">Food & Dining</option>
                  <option value="Shopping">Shopping</option>
                  <option value="Bills & Utilities">Bills & Utilities</option>
                  <option value="Entertainment">Entertainment</option>
                  <option value="Savings">Savings</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">Monthly Limit (₹)</label>
                <input 
                  type="number"
                  placeholder="e.g. 15000"
                  value={customLimit}
                  onChange={(e) => setCustomLimit(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded-xl p-2.5 focus:outline-none focus:border-indigo-500"
                  required
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs text-slate-400 hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs bg-indigo-600 hover:bg-indigo-500 text-white font-semibold"
                >
                  Save Budget
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}