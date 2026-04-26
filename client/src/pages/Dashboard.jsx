import React, { useContext, useState } from 'react';
import { TransactionContext } from '../context/TransactionContext';
import { AuthContext } from '../context/AuthContext';
import TransactionForm from '../components/TransactionForm';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { ArrowUpRight, ArrowDownRight, DollarSign, Plus, AlertTriangle, Users } from 'lucide-react';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#64748b'];

const Dashboard = () => {
  const { summary, transactions, loading } = useContext(TransactionContext);
  const { user, updateBudget } = useContext(AuthContext);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditingBudget, setIsEditingBudget] = useState(false);
  const [newBudget, setNewBudget] = useState(user?.monthlyBudget || 0);

  if (loading) return <div className="flex h-64 items-center justify-center">Loading dashboard...</div>;

  // Process data for charts
  const expenseTransactions = transactions.filter(t => t.type === 'expense');
  
  // Pie Chart Data
  const expensesByCategory = expenseTransactions.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});
  
  const pieData = Object.keys(expensesByCategory).map(key => ({
    name: key,
    value: expensesByCategory[key]
  }));

  // Bar Chart Data (Last 7 days)
  const last7Days = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return d.toISOString().split('T')[0];
  }).reverse();

  const barData = last7Days.map(date => {
    const dayExpenses = expenseTransactions
      .filter(t => t.date.startsWith(date))
      .reduce((sum, t) => sum + t.amount, 0);
    return {
      date: new Date(date).toLocaleDateString('en-US', { weekday: 'short' }),
      amount: dayExpenses
    };
  });

  // Friend Balances
  const friendBalances = transactions.reduce((acc, curr) => {
    if (curr.friendName) {
      if (!acc[curr.friendName]) acc[curr.friendName] = 0;
      if (curr.category === 'Lent') acc[curr.friendName] += curr.amount;
      if (curr.category === 'Borrowed') acc[curr.friendName] -= curr.amount;
    }
    return acc;
  }, {});

  const friendsList = Object.keys(friendBalances)
    .map(name => ({ name, balance: friendBalances[name] }))
    .filter(f => f.balance !== 0);

  const handleBudgetSubmit = async (e) => {
    e.preventDefault();
    await updateBudget(Number(newBudget));
    setIsEditingBudget(false);
  };

  const budgetExceeded = user?.monthlyBudget > 0 && summary.totalExpense > user.monthlyBudget;
  const budgetPercentage = user?.monthlyBudget > 0 ? (summary.totalExpense / user.monthlyBudget) * 100 : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500">Welcome back, {user?.name}</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-primary-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary-500/30 hover:bg-primary-600 hover:-translate-y-0.5 transition-all duration-300"
        >
          <Plus className="h-4 w-4" />
          Add Transaction
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="glass-card p-6 hover:-translate-y-1 transition-all duration-300">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-600">
              <DollarSign className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Total Balance</p>
              <h3 className="text-2xl font-bold text-gray-900">₹{summary.balance.toFixed(2)}</h3>
            </div>
          </div>
        </div>
        
        <div className="glass-card p-6 hover:-translate-y-1 transition-all duration-300">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <ArrowDownRight className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Total Income</p>
              <h3 className="text-2xl font-bold text-gray-900">₹{summary.totalIncome.toFixed(2)}</h3>
            </div>
          </div>
        </div>

        <div className="glass-card p-6 hover:-translate-y-1 transition-all duration-300">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
              <ArrowUpRight className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Total Expenses</p>
              <h3 className="text-2xl font-bold text-gray-900">₹{summary.totalExpense.toFixed(2)}</h3>
            </div>
          </div>
        </div>
      </div>

      {/* Budget & Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Budget Card */}
        <div className="glass-card p-6 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Monthly Budget</h3>
              {!isEditingBudget && (
                <button 
                  onClick={() => setIsEditingBudget(true)}
                  className="text-sm text-primary-600 hover:text-primary-700"
                >
                  Edit Budget
                </button>
              )}
            </div>

            {isEditingBudget ? (
              <form onSubmit={handleBudgetSubmit} className="flex gap-2 mb-4">
                <input
                  type="number"
                  value={newBudget}
                  onChange={(e) => setNewBudget(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                  placeholder="Set monthly budget"
                />
                <button type="submit" className="rounded-lg bg-primary-600 px-4 py-2 text-sm text-white hover:bg-primary-700">Save</button>
                <button type="button" onClick={() => setIsEditingBudget(false)} className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Cancel</button>
              </form>
            ) : (
              <div className="mb-6">
                <div className="flex justify-between items-end mb-2">
                  <span className="text-3xl font-bold text-gray-900">₹{summary.totalExpense.toFixed(2)}</span>
                  <span className="text-sm text-gray-500">of ₹{user?.monthlyBudget || 0}</span>
                </div>
                
                {user?.monthlyBudget > 0 ? (
                  <div className="w-full h-3 bg-gray-200/50 rounded-full overflow-hidden shadow-inner">
                    <div 
                      className={`h-full rounded-full transition-all duration-1000 ${budgetExceeded ? 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]' : 'bg-primary-500 shadow-[0_0_10px_rgba(139,92,246,0.5)]'}`}
                      style={{ width: `${Math.min(budgetPercentage, 100)}%` }}
                    ></div>
                  </div>
                ) : (
                  <p className="text-sm text-gray-500">No budget set. Click edit to set one.</p>
                )}
              </div>
            )}
          </div>

          {budgetExceeded && (
            <div className="mt-4 flex items-start gap-3 rounded-lg bg-red-50 p-4 border border-red-100">
              <AlertTriangle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-medium text-red-800">Budget Exceeded</h4>
                <p className="text-xs text-red-600 mt-1">You have exceeded your monthly budget by ₹{(summary.totalExpense - user.monthlyBudget).toFixed(2)}.</p>
              </div>
            </div>
          )}
        </div>

        {/* Expenses by Category */}
        <div className="glass-card p-6 hover:-translate-y-1 transition-all duration-300 h-80">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Expenses by Category</h3>
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `₹${value.toFixed(2)}`} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-gray-500">No expenses yet</div>
          )}
        </div>

        {/* Recent Spending Trend */}
        <div className="glass-card p-6 hover:-translate-y-1 transition-all duration-300 h-80">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Last 7 Days Spending</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} tickFormatter={(value) => `₹${value}`} />
              <Tooltip cursor={{ fill: '#f8fafc' }} formatter={(value) => [`₹${value}`, 'Amount']} />
              <Bar dataKey="amount" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Friends Balances */}
        <div className="glass-card p-6 hover:-translate-y-1 transition-all duration-300 h-80 overflow-y-auto">
          <div className="flex items-center gap-2 mb-4">
            <Users className="h-5 w-5 text-gray-500" />
            <h3 className="text-lg font-semibold text-gray-900">Friends Balances</h3>
          </div>
          {friendsList.length > 0 ? (
            <div className="space-y-4">
              {friendsList.map((friend, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg border border-gray-100 bg-gray-50/50">
                  <span className="font-medium text-gray-900">{friend.name}</span>
                  <div className="text-right">
                    <span className={`text-sm font-semibold ${friend.balance > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                      {friend.balance > 0 ? 'Owes you: ' : 'You owe: '}
                      ₹{Math.abs(friend.balance).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex h-4/5 items-center justify-center text-sm text-gray-500 text-center">
              No active friend transactions.<br />Add a "Lent" or "Borrowed" transaction to see balances here.
            </div>
          )}
        </div>
      </div>

      <TransactionForm isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default Dashboard;
