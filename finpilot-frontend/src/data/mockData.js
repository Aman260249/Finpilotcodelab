import { Wallet, ArrowDown, ArrowUp, PiggyBank } from 'lucide-react';
import { TrendingUp, Star, Lightbulb } from 'lucide-react';

export const metricStats = [
  {
    id: 'balance',
    title: 'Total Balance',
    amount: '₹82,500',
    percentage: '12.5%',
    isPositive: true,
    icon: Wallet,
    iconBgColor: 'bg-indigo-600/80',
  },
  {
    id: 'income',
    title: 'Income',
    amount: '₹1,20,000',
    percentage: '8.2%',
    isPositive: true,
    icon: ArrowDown,
    iconBgColor: 'bg-emerald-600/80',
  },
  {
    id: 'expenses',
    title: 'Expenses',
    amount: '₹37,500',
    percentage: '15.3%',
    isPositive: true,
    isExpense: true,
    icon: ArrowUp,
    iconBgColor: 'bg-rose-600/80',
  },
  {
    id: 'savings',
    title: 'Savings',
    amount: '₹82,500',
    percentage: '10.8%',
    isPositive: true,
    icon: PiggyBank,
    iconBgColor: 'bg-blue-600/80',
  },
]; 

// Pehle wale metricStats array ke niche ye add karein:

export const chartData = [
  { day: '1', income: 1000, expenses: 2000 },
  { day: '3', income: 15000, expenses: 5000 },
  { day: '5', income: 27000, expenses: 12000 },
  { day: '8', income: 23000, expenses: 10000 },
  { day: '10', income: 25000, expenses: 14000 },
  { day: '12', income: 21000, expenses: 12000 },
  { day: '15', income: 38000, expenses: 19000 },
  { day: '18', income: 35000, expenses: 17000 },
  { day: '20', income: 31000, expenses: 22000 },
  { day: '22', income: 34000, expenses: 21000 },
  { day: '25', income: 41000, expenses: 19000 },
  { day: '28', income: 38000, expenses: 31000 },
  { day: '30', income: 39000, expenses: 29000 },
]; 


export const aiInsightsData = [
  {
    id: 1,
    title: 'You spent 18% more on Shopping',
    description: 'You can save around ₹6,500 if you reduce unnecessary shopping expenses.',
    icon: TrendingUp,
    iconBg: 'bg-indigo-600/80 text-indigo-200',
  },
  {
    id: 2,
    title: 'Great! You saved 12% more this month',
    description: 'Your savings rate has improved compared to last month.',
    icon: Star,
    iconBg: 'bg-blue-600/80 text-blue-200',
  },
  {
    id: 3,
    title: 'Food expenses increased',
    description: 'Your food expenses increased by 15% compared to last month.',
    icon: Lightbulb,
    iconBg: 'bg-amber-600/80 text-amber-200',
  },
]; 


export const recentTransactions = [
  {
    id: 1,
    date: '12 May 2025',
    description: 'Salary from ABC Corp',
    category: 'Salary',
    categoryStyle: 'bg-emerald-900/40 text-emerald-400 border-emerald-500/30',
    type: 'Income',
    isIncome: true,
    amount: '₹60,000',
    paymentMethod: 'Bank Transfer',
  },
  {
    id: 2,
    date: '11 May 2025',
    description: 'Zomato Order',
    category: 'Food',
    categoryStyle: 'bg-amber-900/40 text-amber-400 border-amber-500/30',
    type: 'Expense',
    isIncome: false,
    amount: '-₹850',
    paymentMethod: 'UPI',
  },
  {
    id: 3,
    date: '10 May 2025',
    description: 'Amazon Shopping',
    category: 'Shopping',
    categoryStyle: 'bg-indigo-900/40 text-indigo-400 border-indigo-500/30',
    type: 'Expense',
    isIncome: false,
    amount: '-₹2,499',
    paymentMethod: 'Credit Card',
  },
  {
    id: 4,
    date: '09 May 2025',
    description: 'Electricity Bill',
    category: 'Bills',
    categoryStyle: 'bg-slate-800 text-slate-300 border-slate-700',
    type: 'Expense',
    isIncome: false,
    amount: '-₹1,250',
    paymentMethod: 'UPI',
  },
];