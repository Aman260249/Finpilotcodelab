import React, { useState, useEffect } from 'react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip 
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#1a2235] border border-slate-700/80 p-2 rounded-xl shadow-xl text-xs space-y-1">
        <p className="font-semibold text-slate-300 border-b border-slate-700 pb-1">
          {label}
        </p>
        <div className="flex items-center gap-2 text-emerald-400">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span>Income: ₹{payload[0]?.value?.toLocaleString()}</span>
        </div>
        <div className="flex items-center gap-2 text-rose-400">
          <span className="w-2 h-2 rounded-full bg-rose-400" />
          <span>Expenses: ₹{payload[1]?.value?.toLocaleString()}</span>
        </div>
      </div>
    );
  }
  return null;
};

export default function ExpenseChart() {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const fetchChartData = async () => {
      try {
        const token = localStorage.getItem('token');
        const API_URL = import.meta.env.VITE_API_URL;
        const res = await fetch(`${API_URL}/api/transactions`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();

        if (res.ok) {
          // Process raw transactions into daily aggregated graph format
          const formattedData = processTransactionData(data);
          setChartData(formattedData);
        }
      } catch (error) {
        console.error("Failed to fetch chart data", error);
      }
    };

    fetchChartData();
  }, []);

  // Helper to aggregate data day-wise
  const processTransactionData = (transactions) => {
    const map = {};

    transactions.forEach((t) => {
      const day = new Date(t.date || t.createdAt).getDate();
      const label = `Day ${day}`;

      if (!map[label]) {
        map[label] = { day: label, income: 0, expenses: 0 };
      }

      if (t.type === 'income') {
        map[label].income += Number(t.amount);
      } else if (t.type === 'expense') {
        map[label].expenses += Number(t.amount);
      }
    });

    return Object.values(map);
  };

  return (
    <div className="bg-[#121215] border border-slate-800/80 rounded-2xl p-4 h-full flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xs sm:text-sm font-semibold text-white">Expense Overview</h3>
        <select className="bg-[#1a2235] border border-slate-700/80 text-[11px] text-slate-300 rounded-lg px-2 py-0.5 focus:outline-none cursor-pointer">
          <option>This Month</option>
          <option>Last Month</option>
        </select>
      </div>

      {/* Chart Canvas */}
      <div className="w-full h-[170px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 10, left: -25, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f293d" vertical={false} />
            <XAxis 
              dataKey="day" 
              stroke="#64748b" 
              fontSize={10} 
              tickLine={false} 
              axisLine={false}
              dy={3}
            />
            <YAxis 
              stroke="#64748b" 
              fontSize={10} 
              tickLine={false} 
              axisLine={false}
              tickFormatter={(value) => `₹${value / 1000}k`}
            />
            <Tooltip content={<CustomTooltip />} />

            <Line 
              type="monotone" 
              dataKey="income" 
              stroke="#10b981" 
              strokeWidth={2}
              dot={{ fill: '#10b981', r: 2 }}
              activeDot={{ r: 4 }}
            />
            <Line 
              type="monotone" 
              dataKey="expenses" 
              stroke="#f43f5e" 
              strokeWidth={2}
              dot={{ fill: '#f43f5e', r: 2 }}
              activeDot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-5 mt-1 pt-2 border-t border-slate-800/60 text-[11px] text-slate-400">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span>Income</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-rose-500" />
          <span>Expenses</span>
        </div>
      </div>
    </div>
  );
}