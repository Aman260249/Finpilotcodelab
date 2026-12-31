import React, { useState, useEffect } from 'react';
import { 
  Wallet, TrendingUp, TrendingDown, PiggyBank, 
  ArrowUpRight, ArrowDownRight, MoreVertical, Calendar 
} from 'lucide-react';
import ExpenseChart from '../components/dashboard/ExpenseChart';
import AIInsights from '../components/dashboard/AIInsights';

export default function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const API_URL = import.meta.env.VITE_API_URL;
        const res = await fetch(`${API_URL}/api/transactions`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (res.ok) setTransactions(data);
      } catch (err) {
        console.error('Error loading dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, [token]);

  // MongoDB calculated metrics
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const totalBalance = totalIncome - totalExpense;
  const savings = Math.max(totalBalance, 0);

  return (
    <div className="w-full space-y-6 p-4 lg:p-8">
      {/* 1. Top 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Balance */}
        <div className="bg-[#121215] border border-slate-800/80 p-5 rounded-2xl shadow-lg space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Total Balance</span>
            <div className="p-2.5 bg-indigo-500/10 text-indigo-400 rounded-xl">
              <Wallet className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">₹{totalBalance.toLocaleString('en-IN')}</h2>
            <p className="text-[11px] text-emerald-400 flex items-center gap-1 mt-1 font-medium">
              <ArrowUpRight className="w-3.5 h-3.5" /> 12.5% <span className="text-slate-500">from last month</span>
            </p>
          </div>
        </div>

        {/* Income */}
        <div className="bg-[#121215] border border-slate-800/80 p-5 rounded-2xl shadow-lg space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Income</span>
            <div className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-full">
              <ArrowDownRight className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">₹{totalIncome.toLocaleString('en-IN')}</h2>
            <p className="text-[11px] text-emerald-400 flex items-center gap-1 mt-1 font-medium">
              <ArrowUpRight className="w-3.5 h-3.5" /> 8.2% <span className="text-slate-500">from last month</span>
            </p>
          </div>
        </div>

        {/* Expenses */}
        <div className="bg-[#121215] border border-slate-800/80 p-5 rounded-2xl shadow-lg space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Expenses</span>
            <div className="p-2.5 bg-rose-500/10 text-rose-400 rounded-full">
              <ArrowUpRight className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">₹{totalExpense.toLocaleString('en-IN')}</h2>
            <p className="text-[11px] text-rose-400 flex items-center gap-1 mt-1 font-medium">
              <ArrowUpRight className="w-3.5 h-3.5" /> 15.3% <span className="text-slate-500">from last month</span>
            </p>
          </div>
        </div>

        {/* Savings */}
        <div className="bg-[#121215] border border-slate-800/80 p-5 rounded-2xl shadow-lg space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Savings</span>
            <div className="p-2.5 bg-blue-500/10 text-blue-400 rounded-full">
              <PiggyBank className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">₹{savings.toLocaleString('en-IN')}</h2>
            <p className="text-[11px] text-emerald-400 flex items-center gap-1 mt-1 font-medium">
              <ArrowUpRight className="w-3.5 h-3.5" /> 10.8% <span className="text-slate-500">from last month</span>
            </p>
          </div>
        </div>
      </div>

      {/* 2. Middle Section: Expense Overview + AI Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        <div className="lg:col-span-2">
          <ExpenseChart />
        </div>
        <div className="lg:col-span-1">
          <AIInsights />
        </div>
      </div>

      {/* 3. Bottom Table: Recent Transactions */}
      <div className="bg-[#121215] border border-slate-800/80 rounded-2xl p-5 shadow-lg space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white">Recent Transactions</h3>
          <a href="/transactions" className="text-xs text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-1">
            View All Transactions &rarr;
          </a>
        </div>

        {loading ? (
          <p className="text-xs text-slate-400 text-center py-6">Loading transactions...</p>
        ) : transactions.length === 0 ? (
          <p className="text-xs text-slate-400 text-center py-6">No recent transactions found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 text-[11px]">
                  <th className="py-3 px-2 font-medium">Date</th>
                  <th className="py-3 px-2 font-medium">Description</th>
                  <th className="py-3 px-2 font-medium">Category</th>
                  <th className="py-3 px-2 font-medium">Type</th>
                  <th className="py-3 px-2 font-medium">Amount</th>
                  <th className="py-3 px-2 font-medium">Payment Method</th>
                  <th className="py-3 px-2 font-medium text-right"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-200">
                {transactions.slice(0, 5).map((item) => (
                  <tr key={item._id} className="hover:bg-slate-900/40 transition-colors">
                    <td className="py-3 px-2 flex items-center gap-2 text-slate-400">
                      <Calendar className="w-3.5 h-3.5" />
                      {item.date || 'Aug 24, 2026'}
                    </td>
                    <td className="py-3 px-2 font-semibold text-white">{item.title}</td>
                    <td className="py-3 px-2">
                      <span className="px-2.5 py-1 rounded-md text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        {item.category || 'General'}
                      </span>
                    </td>
                    <td className="py-3 px-2">
                      <span className={`flex items-center gap-1 font-medium ${
                        item.type === 'income' ? 'text-emerald-400' : 'text-rose-400'
                      }`}>
                        {item.type === 'income' ? 'Income' : 'Expense'}
                        {item.type === 'income' ? <ArrowDownRight className="w-3 h-3" /> : <ArrowUpRight className="w-3 h-3" />}
                      </span>
                    </td>
                    <td className={`py-3 px-2 font-bold ${
                      item.type === 'income' ? 'text-emerald-400' : 'text-rose-400'
                    }`}>
                      {item.type === 'income' ? '' : '-'}₹{Number(item.amount).toLocaleString('en-IN')}
                    </td>
                    <td className="py-3 px-2 text-slate-400">{item.paymentMethod || 'UPI'}</td>
                    <td className="py-3 px-2 text-right">
                      <button className="text-slate-500 hover:text-white">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}