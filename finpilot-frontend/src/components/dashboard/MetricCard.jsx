// Dashboard.jsx
import MetricCard from './MetricCard';
import { Wallet, TrendingUp, TrendingDown, PiggyBank } from 'lucide-react';

export default function DashboardPage() {
  const [metrics, setMetrics] = useState({
    balance: 0,
    income: 0,
    expenses: 0,
    savingsRate: 0,
  });

  useEffect(() => {
    const fetchMetrics = async () => {
      const token = localStorage.getItem('token');
      const API_URL = import.meta.env.VITE_API_URL;
      const res = await fetch(`${API_URL}/api/transactions`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      
      if (res.ok) {
        const income = data.filter(t => t.type === 'income').reduce((acc, t) => acc + Number(t.amount), 0);
        const expenses = data.filter(t => t.type === 'expense').reduce((acc, t) => acc + Number(t.amount), 0);
        const balance = income - expenses;
        const savingsRate = income > 0 ? (((income - expenses) / income) * 100).toFixed(1) : 0;

        setMetrics({ balance, income, expenses, savingsRate });
      }
    };

    fetchMetrics();
  }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <MetricCard
        title="Total Balance"
        amount={`₹${metrics.balance.toLocaleString('en-IN')}`}
        percentage="12%"
        isPositive={metrics.balance >= 0}
        icon={Wallet}
        iconBgColor="bg-indigo-500/20 text-indigo-400"
      />
      <MetricCard
        title="Total Income"
        amount={`₹${metrics.income.toLocaleString('en-IN')}`}
        percentage="8%"
        isPositive={true}
        icon={TrendingUp}
        iconBgColor="bg-emerald-500/20 text-emerald-400"
      />
      <MetricCard
        title="Total Expenses"
        amount={`₹${metrics.expenses.toLocaleString('en-IN')}`}
        percentage="3%"
        isPositive={false}
        isExpense={true}
        icon={TrendingDown}
        iconBgColor="bg-rose-500/20 text-rose-400"
      />
      <MetricCard
        title="Savings Rate"
        amount={`${metrics.savingsRate}%`}
        percentage="5%"
        isPositive={metrics.savingsRate > 20}
        icon={PiggyBank}
        iconBgColor="bg-sky-500/20 text-sky-400"
      />
    </div>
  );
}