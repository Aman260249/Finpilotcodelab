import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, PieChart, Pie, Cell 
} from 'recharts';
import { 
  TrendingUp, ArrowUpRight, ShieldCheck, Loader2, 
  Calendar, ShoppingBag, Utensils, Zap, Film, PiggyBank, DollarSign 
} from 'lucide-react';

const CATEGORY_COLORS = {
  'Shopping': '#ec4899',
  'Food': '#f59e0b',
  'Food & Dining': '#f59e0b',
  'Bills & Utilities': '#3b82f6',
  'Entertainment': '#8b5cf6',
  'Savings': '#10b981',
  'Salary': '#22c55e',
  'Other': '#64748b'
};

export default function Analytics() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTransactions = async () => {
      const token = localStorage.getItem('token');
      try {
        const API_URL = import.meta.env.VITE_API_URL;
        const res = await fetch(`${API_URL}/api/transactions`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (res.ok) setTransactions(data);
      } catch (err) {
        console.error('Error fetching analytics:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  // Compute Metrics
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const savingsRate = totalIncome > 0 
    ? (((totalIncome - totalExpense) / totalIncome) * 100).toFixed(1) 
    : '0.0';

  // Compute Category Data
  const categoryMap = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + Number(t.amount);
      return acc;
    }, {});

  const categoryData = Object.entries(categoryMap).map(([name, value], idx) => ({
    name,
    value,
    color: CATEGORY_COLORS[name] || Object.values(CATEGORY_COLORS)[idx % 7]
  }));

  const highestCategoryObj = categoryData.length > 0 
    ? categoryData.reduce((prev, current) => (prev.value > current.value ? prev : current), categoryData[0])
    : { name: 'N/A', value: 0 };

  // Group Cash Flow
  const monthlyDataMap = transactions.reduce((acc, t) => {
    const rawDate = t.date || t.createdAt;
    const date = rawDate ? new Date(rawDate) : new Date();
    const month = date.toLocaleString('default', { month: 'short' });
    
    if (!acc[month]) acc[month] = { month, income: 0, expenses: 0 };
    if (t.type === 'income') acc[month].income += Number(t.amount);
    if (t.type === 'expense') acc[month].expenses += Number(t.amount);
    
    return acc;
  }, {});

  const monthlyData = Object.values(monthlyDataMap);

  if (loading) {
    return (
      <div className="w-full h-96 flex items-center justify-center text-indigo-400">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="w-full space-y-6 p-4 lg:p-8">
      {/* Top Header + Time Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">Financial Analytics</h1>
          <p className="text-xs text-slate-400 mt-0.5">Deep insights into your cash flow and spending patterns.</p>
        </div>
        <div className="flex items-center gap-2 bg-[#121215] border border-slate-800 px-3 py-1.5 rounded-xl text-xs text-slate-300">
          <Calendar className="w-4 h-4 text-indigo-400" />
          <span>This Month</span>
        </div>
      </div>

      {/* Top 3 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Card 1 */}
        <div className="bg-[#121215] border border-slate-800/80 rounded-2xl p-5 shadow-lg relative overflow-hidden group hover:border-indigo-500/40 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Net Savings Rate</span>
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-white mt-3">{savingsRate}%</h3>
          <p className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> Calculated from live flow
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-[#121215] border border-slate-800/80 rounded-2xl p-5 shadow-lg relative overflow-hidden group hover:border-rose-500/40 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Total Expenses</span>
            <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
              <ArrowUpRight className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-white mt-3">₹{totalExpense.toLocaleString('en-IN')}</h3>
          <p className="text-[11px] text-slate-400 mt-1">Across recorded transactions</p>
        </div>

        {/* Card 3 */}
        <div className="bg-[#121215] border border-slate-800/80 rounded-2xl p-5 shadow-lg relative overflow-hidden group hover:border-amber-500/40 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Highest Expense</span>
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <ShoppingBag className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-white mt-3">{highestCategoryObj.name}</h3>
          <p className="text-[11px] text-amber-400 mt-1 font-medium">₹{highestCategoryObj.value.toLocaleString('en-IN')} total spent</p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cash Flow Comparison */}
        <div className="lg:col-span-2 bg-[#121215] border border-slate-800/80 rounded-2xl p-5 shadow-lg space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white">Cash Flow Comparison</h2>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /><span className="text-slate-400">Income</span></div>
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-rose-500" /><span className="text-slate-400">Expenses</span></div>
            </div>
          </div>

          <div className="h-64 w-full">
            {monthlyData.length === 0 ? (
              <div className="h-full flex items-center justify-center text-xs text-slate-500">No transaction entries found</div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }} barGap={6}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="month" stroke="#64748b" fontSize={11} tickLine={false} />
                  <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
                  <Tooltip 
                    cursor={{ fill: 'rgba(255, 255, 255, 0.03)' }}
                    contentStyle={{ backgroundColor: '#121215', borderColor: '#1e293b', borderRadius: '12px', fontSize: '12px', color: '#fff' }} 
                  />
                  <Bar dataKey="income" fill="#10b981" radius={[6, 6, 0, 0]} maxBarSize={45} name="Income" />
                  <Bar dataKey="expenses" fill="#f43f5e" radius={[6, 6, 0, 0]} maxBarSize={45} name="Expenses" />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Category Expense Breakdown */}
        <div className="bg-[#121215] border border-slate-800/80 rounded-2xl p-5 shadow-lg flex flex-col justify-between">
          <h2 className="text-sm font-semibold text-white mb-2">Category Expense Breakdown</h2>
          
          <div className="h-48 w-full relative flex items-center justify-center">
            {categoryData.length === 0 ? (
              <div className="text-xs text-slate-500">No expenses logged yet</div>
            ) : (
              <>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={75}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} stroke="#121215" strokeWidth={2} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#121215', borderColor: '#1e293b', borderRadius: '12px', fontSize: '12px', color: '#fff' }} 
                    />
                  </PieChart>
                </ResponsiveContainer>
                {/* Center Badge */}
                <div className="absolute flex flex-col items-center justify-center text-center pointer-events-none">
                  <span className="text-[10px] text-slate-400 font-medium uppercase">Total</span>
                  <span className="text-xs font-bold text-white">₹{totalExpense.toLocaleString('en-IN')}</span>
                </div>
              </>
            )}
          </div>

          {/* Styled Legend List */}
          <div className="space-y-2 mt-3 pt-3 border-t border-slate-800/80">
            {categoryData.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-slate-300 font-medium">{item.name}</span>
                </div>
                <span className="text-slate-100 font-semibold">₹{item.value.toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}