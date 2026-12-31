import React, { useState, useEffect } from 'react';
import { Plus, Trash2, ArrowUpRight, ArrowDownRight, Tag, CreditCard } from 'lucide-react';

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');
  const [category, setCategory] = useState('Shopping');
  const [paymentMethod, setPaymentMethod] = useState('UPI'); // Default UPI
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem('token');

  // 1. Database se transactions fetch karna
  const fetchTransactions = async () => {
    try {
      const API_URL = import.meta.env.VITE_API_URL;
      const res = await fetch(`${API_URL}/api/transactions`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      if (res.ok) {
        setTransactions(data);
      }
    } catch (err) {
      console.error('Error fetching transactions:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  // 2. Naya Transaction Database me save karna
  const handleAddTransaction = async (e) => {
    e.preventDefault();
    if (!title || !amount) return;

    try { 
      const API_URL = import.meta.env.VITE_API_URL;
      const res = await fetch(`${API_URL}/api/transactions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          amount: Number(amount),
          type,
          category,
          paymentMethod, // Added paymentMethod field
          date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        }),
      });

      if (res.ok) {
        setTitle('');
        setAmount('');
        fetchTransactions(); // Refresh list after adding
      }
    } catch (err) {
      console.error('Error adding transaction:', err);
    }
  };

  // 3. Transaction Delete karna
  const handleDelete = async (id) => {
    try {
      const API_URL = import.meta.env.VITE_API_URL;
      const res = await fetch(`${API_URL}/api/transactions/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        setTransactions(transactions.filter((t) => t._id !== id));
      }
    } catch (err) {
      console.error('Error deleting transaction:', err);
    }
  };

  return (
    <div className="w-full space-y-6 p-4 lg:p-8">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-white">Transactions History</h1>
        <p className="text-xs text-slate-400 mt-0.5">Manage and track your income and expenses.</p>
      </div>

      {/* Add Transaction Form */}
      <form onSubmit={handleAddTransaction} className="bg-[#121215] border border-slate-800 rounded-2xl p-4 shadow-lg flex flex-wrap lg:flex-nowrap gap-3 items-center">
        <input
          type="text"
          placeholder="Transaction Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="flex-1 min-w-[150px] bg-slate-900 border border-slate-800 text-xs text-white rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-indigo-500"
        />

        <input
          type="number"
          placeholder="Amount (₹)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
          className="w-32 bg-slate-900 border border-slate-800 text-xs text-white rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-indigo-500"
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="bg-slate-900 border border-slate-800 text-xs text-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none"
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="bg-slate-900 border border-slate-800 text-xs text-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none"
        >
          <option value="Shopping">Shopping</option>
          <option value="Food">Food</option>
          <option value="Salary">Salary</option>
          <option value="Bills">Bills</option>
          <option value="Entertainment">Entertainment</option>
        </select>

        {/* Payment Method Select Dropdown */}
        <select
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
          className="bg-slate-900 border border-slate-800 text-xs text-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none"
        >
          <option value="UPI">UPI</option>
          <option value="Cash">Cash</option>
          <option value="Card">Card</option>
        </select>

        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add Item
        </button>
      </form>

      {/* Transactions Table */}
      <div className="bg-[#121215] border border-slate-800 rounded-2xl overflow-hidden shadow-lg">
        {loading ? (
          <div className="p-8 text-center text-xs text-slate-400">Loading transactions...</div>
        ) : transactions.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-400">No transactions added yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-900/40 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  <th className="p-4">Transaction</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Method</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Amount</th>
                  <th className="p-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-xs">
                {transactions.map((item) => (
                  <tr key={item._id} className="hover:bg-slate-900/30 transition-colors">
                    <td className="p-4 font-medium text-white flex items-center gap-2.5">
                      <div className={`p-1.5 rounded-lg ${item.type === 'income' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                        {item.type === 'income' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                      </div>
                      {item.title}
                    </td>
                    <td className="p-4 text-slate-400">
                      <span className="inline-flex items-center gap-1 bg-slate-900 px-2 py-1 rounded-md border border-slate-800 text-[10px]">
                        <Tag className="w-3 h-3 text-slate-500" /> {item.category}
                      </span>
                    </td>
                    <td className="p-4 text-slate-300">
                      <span className="inline-flex items-center gap-1.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 px-2 py-0.5 rounded-full text-[10px] font-medium">
                        <CreditCard className="w-3 h-3" /> {item.paymentMethod || 'UPI'}
                      </span>
                    </td>
                    <td className="p-4 text-slate-400">{item.date}</td>
                    <td className={`p-4 font-bold ${item.type === 'income' ? 'text-emerald-400' : 'text-slate-200'}`}>
                      {item.type === 'income' ? '+' : '-'}₹{Number(item.amount).toLocaleString('en-IN')}
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleDelete(item._id)}
                        className="text-slate-500 hover:text-rose-400 transition-colors p-1"
                      >
                        <Trash2 className="w-4 h-4" />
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