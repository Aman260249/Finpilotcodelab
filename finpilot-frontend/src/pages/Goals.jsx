import React, { useState, useEffect } from 'react';
import { Plus, Calendar, CheckCircle2, Loader2, X } from 'lucide-react';

const CATEGORY_COLORS = {
  Tech: 'bg-indigo-500',
  Savings: 'bg-emerald-500',
  Travel: 'bg-amber-500',
  Lifestyle: 'bg-rose-500',
  Other: 'bg-purple-500'
};

const initialGoalsData = [
  {
    id: 1,
    title: 'New Gaming Setup',
    saved: 45000,
    target: 80000,
    deadline: 'Dec 2026',
    category: 'Tech',
    color: 'bg-indigo-500',
  },
  {
    id: 2,
    title: 'Emergency Reserve',
    saved: 120000,
    target: 150000,
    deadline: 'Nov 2026',
    category: 'Savings',
    color: 'bg-emerald-500',
  },
  {
    id: 3,
    title: 'Goa Vacation',
    saved: 15000,
    target: 30000,
    deadline: 'Oct 2026',
    category: 'Travel',
    color: 'bg-amber-500',
  },
];

export default function Goals() {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [title, setTitle] = useState('');
  const [target, setTarget] = useState('');
  const [saved, setSaved] = useState('');
  const [deadline, setDeadline] = useState('');
  const [category, setCategory] = useState('Savings');

  useEffect(() => {
    // Load local stored goals or fallback to initial defaults
    const localGoals = localStorage.getItem('user_goals');
    if (localGoals) {
      try {
        setGoals(JSON.parse(localGoals));
      } catch (err) {
        setGoals(initialGoalsData);
      }
    } else {
      setGoals(initialGoalsData);
      localStorage.setItem('user_goals', JSON.stringify(initialGoalsData));
    }
    setLoading(false);
  }, []);

  const handleAddGoal = (e) => {
    e.preventDefault();
    if (!title || !target) return;

    const newGoal = {
      id: Date.now(),
      title,
      target: Number(target),
      saved: Number(saved) || 0,
      deadline: deadline || 'Dec 2026',
      category,
      color: CATEGORY_COLORS[category] || 'bg-indigo-500'
    };

    const updatedGoals = [...goals, newGoal];
    setGoals(updatedGoals);
    localStorage.setItem('user_goals', JSON.stringify(updatedGoals));

    // Reset Form
    setTitle('');
    setTarget('');
    setSaved('');
    setDeadline('');
    setIsModalOpen(false);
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
          <h1 className="text-xl font-bold text-white">Financial Goals</h1>
          <p className="text-xs text-slate-400 mt-0.5">Track your savings targets and milestones.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-2 transition-colors cursor-pointer w-fit shadow-md shadow-indigo-600/30"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Goal</span>
        </button>
      </div>

      {/* Goal Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {goals.map((goal) => {
          const percentage = goal.target > 0 ? Math.min(Math.round((goal.saved / goal.target) * 100), 100) : 0;
          const isCompleted = goal.saved >= goal.target;

          return (
            <div key={goal.id} className="bg-[#121215] border border-slate-800/80 rounded-2xl p-5 shadow-lg flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-semibold text-slate-400 bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-md uppercase tracking-wider">
                    {goal.category}
                  </span>
                  <div className="flex items-center gap-1 text-[11px] text-slate-400">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    <span>{goal.deadline}</span>
                  </div>
                </div>

                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  {goal.title}
                  {isCompleted && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                </h3>
              </div>

              {/* Progress Section */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">Saved: <strong className="text-emerald-400">₹{Number(goal.saved).toLocaleString('en-IN')}</strong></span>
                  <span className="text-slate-400">Target: <strong className="text-slate-200">₹{Number(goal.target).toLocaleString('en-IN')}</strong></span>
                </div>

                <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-800">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${goal.color || 'bg-indigo-500'}`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>

                <div className="flex justify-between items-center text-[10px] text-slate-400 pt-1">
                  <span className="font-semibold text-indigo-400">{percentage}% Achieved</span>
                  <span>₹{Math.max(goal.target - goal.saved, 0).toLocaleString('en-IN')} Needed</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal: Add Goal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-[#121215] border border-slate-800 rounded-2xl p-6 w-full max-w-md space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Create New Goal</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddGoal} className="space-y-3">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Goal Title</label>
                <input 
                  type="text"
                  placeholder="e.g. New Laptop"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded-xl p-2.5 focus:outline-none focus:border-indigo-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Target Amount (₹)</label>
                  <input 
                    type="number"
                    placeholder="50000"
                    value={target}
                    onChange={(e) => setTarget(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded-xl p-2.5 focus:outline-none focus:border-indigo-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Current Saved (₹)</label>
                  <input 
                    type="number"
                    placeholder="10000"
                    value={saved}
                    onChange={(e) => setSaved(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded-xl p-2.5 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Category</label>
                  <select 
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded-xl p-2.5 focus:outline-none focus:border-indigo-500"
                  >
                    <option value="Savings">Savings</option>
                    <option value="Tech">Tech</option>
                    <option value="Travel">Travel</option>
                    <option value="Lifestyle">Lifestyle</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Target Deadline</label>
                  <input 
                    type="text"
                    placeholder="e.g. Dec 2026"
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded-xl p-2.5 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3">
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
                  Save Goal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}