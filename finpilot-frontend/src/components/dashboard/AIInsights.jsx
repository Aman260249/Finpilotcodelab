import React, { useState, useEffect } from 'react';
import { Sparkles, TrendingUp, AlertTriangle, Lightbulb, ShieldAlert, Loader2 } from 'lucide-react';

export default function AIInsights() {
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const generateInsights = async () => {
      const token = localStorage.getItem('token');
      try {
        const API_URL = import.meta.env.VITE_API_URL;
        const res = await fetch(`${API_URL}/api/transactions`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const transactions = await res.json();

        if (res.ok) {
          const generated = analyzeTransactions(transactions);
          setInsights(generated);
        }
      } catch (err) {
        console.error('Error generating AI Insights:', err);
      } finally {
        setLoading(false);
      }
    };

    generateInsights();
  }, []);

  // Pure Client-side Dynamic Rules engine
  const analyzeTransactions = (data) => {
    const results = [];
    const expenses = data.filter((t) => t.type === 'expense');
    const totalExpense = expenses.reduce((sum, t) => sum + Number(t.amount), 0);
    const totalIncome = data.filter((t) => t.type === 'income').reduce((sum, t) => sum + Number(t.amount), 0);

    // Rule 1: High Category Spending Alert
    const categoryMap = expenses.reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + Number(t.amount);
      return acc;
    }, {});

    const topCategory = Object.entries(categoryMap).sort((a, b) => b[1] - a[1])[0];
    if (topCategory) {
      results.push({
        id: 'top-spend',
        icon: AlertTriangle,
        iconBg: 'bg-amber-500/10 text-amber-400 border border-amber-500/20',
        title: `High ${topCategory[0]} Expense`,
        description: `You spent ₹${topCategory[1].toLocaleString('en-IN')} on ${topCategory[0]}. This accounts for most of your budget.`,
      });
    }

    // Rule 2: Savings Health Check
    if (totalIncome > 0) {
      const savingsRate = (((totalIncome - totalExpense) / totalIncome) * 100).toFixed(1);
      if (savingsRate >= 20) {
        results.push({
          id: 'savings-good',
          icon: TrendingUp,
          iconBg: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
          title: 'Strong Savings Rate',
          description: `You saved ${savingsRate}% of your income. Great job keeping your expenses controlled!`,
        });
      } else {
        results.push({
          id: 'savings-low',
          icon: ShieldAlert,
          iconBg: 'bg-rose-500/10 text-rose-400 border border-rose-500/20',
          title: 'Low Savings Rate Alert',
          description: `Current savings rate is only ${savingsRate}%. Try reducing non-essential spending.`,
        });
      }
    }

    // Rule 3: Smart Tip
    results.push({
      id: 'smart-tip',
      icon: Lightbulb,
      iconBg: 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20',
      title: 'Smart Budgeting Tip',
      description: 'Setting emergency funds equivalent to 3 months of expenses increases financial stability.',
    });

    return results;
  };

  return (
    <div className="bg-[#121215] border border-slate-800/80 rounded-2xl p-5 h-full flex flex-col justify-between shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <h3 className="text-sm font-semibold text-white">AI Insights</h3>
        </div>
        <span className="text-[10px] bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-semibold px-2 py-0.5 rounded-full">
          Live Analysis
        </span>
      </div>

      {/* Cards List */}
      <div className="space-y-2.5 flex-1 flex flex-col justify-between">
        {loading ? (
          <div className="flex items-center justify-center py-8 text-indigo-400">
            <Loader2 className="w-5 h-5 animate-spin" />
          </div>
        ) : insights.length === 0 ? (
          <p className="text-xs text-slate-400 text-center py-6">No insights available right now.</p>
        ) : (
          insights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 flex items-start gap-3 hover:border-slate-700/80 transition-all"
              >
                <div className={`p-2 rounded-lg ${item.iconBg} shrink-0 mt-0.5`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="space-y-0.5">
                  <h4 className="text-xs font-semibold text-slate-100 leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 leading-tight">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}