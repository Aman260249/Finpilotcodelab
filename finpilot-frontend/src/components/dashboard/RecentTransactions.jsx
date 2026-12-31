import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Trash2, 
  ArrowRight,
  Loader2 
} from 'lucide-react';

export default function RecentTransactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch Live Transactions from Backend
  const fetchTransactions = async () => {
    try {
      const token = localStorage.getItem('token');
      const API_URL = import.meta.env.VITE_API_URL;
      const res = await fetch(`${API_URL}/api/transactions`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) {
        // Sirf top 5 latest transactions show karenge
        setTransactions(data.slice(0, 5));
      }
    } catch (err) {
      console.error('Failed to load transactions', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  // Delete Transaction Handler
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this transaction?')) return;
    try {
      const token = localStorage.getItem('token');
      const API_URL = import.meta.env.VITE_API_URL;
      const res = await fetch(`${API_URL}/api/transactions/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setTransactions((prev) => prev.filter((t) => t._id !== id));
      }
    } catch (err) {
      console.error('Failed to delete transaction', err);
    }
  };

  return (
    <div className="w-full bg-[#121215] border border-slate-800/80 rounded-2xl p-4 sm:p-5 shadow-lg">
      <div className="flex items-center justify-between mb-4 shrink-0">
        <h3 className="text-sm sm:text-base font-semibold text-white">Recent Transactions</h3>
        <a 
          href="/transactions" 
          className="flex items-center gap-1 text-xs font-medium text-indigo-400 hover:text-indigo-300 transition-colors"
        >
          <span>View All Transactions</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {loading ? (
        <div className="flex justify-center py-6 text-indigo-400">
          <Loader2 className="w-5 h-5 animate-spin" />
        </div>
      ) : transactions.length === 0 ? (
        <p className="text-xs text-slate-400 text-center py-6">No recent transactions found.</p>
      ) : (
        <>
          {/* Desktop Table View */}
          <div className="hidden sm:block w-full overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-xs font-medium text-slate-400 border-b border-slate-800/80">
                  <th className="pb-2.5 px-3 font-medium">Date</th>
                  <th className="pb-2.5 px-3 font-medium">Description</th>
                  <th className="pb-2.5 px-3 font-medium">Category</th>
                  <th className="pb-2.5 px-3 font-medium">Type</th>
                  <th className="pb-2.5 px-3 font-medium">Amount</th>
                  <th className="pb-2.5 px-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-xs sm:text-sm">
                {transactions.map((tx) => {
                  const isIncome = tx.type === 'income';
                  return (
                    <tr key={tx._id} className="hover:bg-slate-900/40 transition-colors group">
                      <td className="py-3 px-3 text-slate-300 font-medium whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-3.5 h-3.5 text-slate-500" />
                          <span>{new Date(tx.date || tx.createdAt).toLocaleDateString('en-IN')}</span>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-white font-medium whitespace-nowrap">
                        {tx.title || tx.description}
                      </td>
                      <td className="py-3 px-3 whitespace-nowrap">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-medium border border-slate-700 bg-slate-800/50 text-slate-300">
                          {tx.category}
                        </span>
                      </td>
                      <td className="py-3 px-3 whitespace-nowrap">
                        <div className={`flex items-center gap-1 text-xs font-semibold ${
                          isIncome ? 'text-emerald-400' : 'text-rose-400'
                        }`}>
                          <span className="capitalize">{tx.type}</span>
                          {isIncome ? <ArrowDownLeft className="w-3.5 h-3.5" /> : <ArrowUpRight className="w-3.5 h-3.5" />}
                        </div>
                      </td>
                      <td className={`py-3 px-3 font-semibold whitespace-nowrap ${
                        isIncome ? 'text-emerald-400' : 'text-rose-400'
                      }`}>
                        {isIncome ? '+' : '-'}₹{Number(tx.amount).toLocaleString('en-IN')}
                      </td>
                      <td className="py-3 px-3 text-right whitespace-nowrap">
                        <button 
                          onClick={() => handleDelete(tx._id)}
                          className="p-1 text-slate-500 hover:text-rose-400 rounded-lg hover:bg-slate-800 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Card View */}
          <div className="block sm:hidden space-y-3 w-full">
            {transactions.map((tx) => {
              const isIncome = tx.type === 'income';
              return (
                <div key={tx._id} className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(tx.date || tx.createdAt).toLocaleDateString('en-IN')}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-medium border border-slate-700 bg-slate-800/50 text-slate-300">
                      {tx.category}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-white">{tx.title || tx.description}</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-xs font-bold ${isIncome ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {isIncome ? '+' : '-'}₹{Number(tx.amount).toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}