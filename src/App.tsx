import React, { useMemo } from 'react';
import { useFinance } from './contexts/FinanceContext';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Doughnut, Line } from 'react-chartjs-2';
import { Users, DollarSign, TrendingUp, BarChart3, Filter, Search, Plus } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
);

function App() {
  const { summary, filteredTransactions, role, setRole, filters, setFilters } = useFinance();

  const categoryExpenses = useMemo(() => {
    const cats = filteredTransactions.reduce((acc: Record<string, number>, t) => {
      if (t.type === 'expense') {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
      }
      return acc;
    }, {});
    return Object.entries(cats).map(([label, value]) => ({ label, value: Number(value.toFixed(0)) }));
  }, [filteredTransactions]);

  const highestCategory = useMemo(() => 
    categoryExpenses.reduce((max, c) => c.value > (max.value || 0) ? c : max, { label: 'None', value: 0 } as any),
    [categoryExpenses]
  );

  const trendData = useMemo(() => ({
    labels: ['Sep', 'Oct 1-7', 'Oct 8-14', 'Oct 15-21'],
    datasets: [{
      label: 'Balance',
      data: [4800, 5150, 5300, 5480],
      borderColor: 'rgb(59, 130, 246)',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      tension: 0.4,
      fill: true,
      pointBackgroundColor: '#3b82f6',
      pointBorderColor: '#ffffff',
      pointBorderWidth: 2,
      pointRadius: 6,
    }],
  }), []);

  const pieData = useMemo(() => ({
    labels: categoryExpenses.slice(0, 5).map(c => c.label),
    datasets: [{
      data: categoryExpenses.slice(0, 5).map(c => c.value),
      backgroundColor: ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'],
      borderWidth: 0,
      hoverOffset: 8,
    }],
  }), [categoryExpenses]);

  const categories = useMemo(() => Array.from(new Set(filteredTransactions.map(t => t.category))), [filteredTransactions]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-gray-900 overflow-hidden">
      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl animate-float" style={{animationDelay: '1s'}}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <header className="text-center mb-20 animate-fadeInUp">
          <div className="inline-block">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 bg-clip-text text-transparent pb-4 drop-shadow-2xl">
              Finance
            </h1>
            <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mx-auto mb-8 animate-pulseGlow"></div>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 font-light max-w-2xl mx-auto leading-relaxed">
              Track your financial journey with elegant insights and powerful tools
            </p>
          </div>
          
          {/* Role Switcher */}
          <div className="mt-12 flex justify-center">
            <div className="glass p-1 rounded-2xl backdrop-blur-md border border-white/20 shadow-2xl">
              <select 
                value={role} 
                onChange={(e) => setRole(e.target.value as Role)}
                className="btn-primary text-lg pl-10 pr-12 py-4 bg-none appearance-none cursor-pointer"
              >
                <option value="viewer">👁️ Viewer Mode</option>
                <option value="admin">⚙️ Admin Mode</option>
              </select>
            </div>
          </div>
        </header>

        {/* Main Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-16">
          {/* Summary Cards Column */}
          <div className="space-y-6 xl:pr-8">
            {/* Balance Card */}
            <div className="glass p-8 rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 border border-white/30 animate-fadeInUp" style={{animationDelay: '0.1s'}}>
              <div className="flex items-center gap-4 mb-6">
                <div className="p-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg">
                  <DollarSign className="w-8 h-8 text-white drop-shadow-lg" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Portfolio Balance</p>
                </div>
              </div>
              <div className="text-5xl xl:text-6xl font-black bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                ${summary.balance.toLocaleString()}
              </div>
              <div className="h-2 bg-gradient-to-r from-emerald-400 to-blue-500 rounded-full mt-6 overflow-hidden">
                <div className="h-full bg-emerald-500 animate-pulseGlow w-4/5 rounded-full"></div>
              </div>
            </div>

            {/* Income Card */}
            <div className="group bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 rounded-3xl shadow-2xl hover:shadow-3xl hover:-translate-y-2 transition-all duration-500 border-0 animate-fadeInUp" style={{animationDelay: '0.2s'}}>
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                  <TrendingUp className="w-7 h-7 drop-shadow-lg" />
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wider opacity-90">Monthly Income</p>
                </div>
              </div>
              <div className="text-4xl font-black drop-shadow-2xl group-hover:scale-105 transition-transform duration-300">
                +${summary.income.toLocaleString()}
              </div>
            </div>

            {/* Expenses Card */}
            <div className="group bg-gradient-to-br from-rose-500 to-orange-500 text-white p-8 rounded-3xl shadow-2xl hover:shadow-3xl hover:-translate-y-2 transition-all duration-500 border-0 animate-fadeInUp" style={{animationDelay: '0.3s'}}>
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                  <BarChart3 className="w-7 h-7 drop-shadow-lg" />
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wider opacity-90">Monthly Expenses</p>
                </div>
              </div>
              <div className="text-4xl font-black drop-shadow-2xl group-hover:scale-105 transition-transform duration-300">
                -${summary.expenses.toLocaleString()}
              </div>
            </div>
          </div>

          {/* Charts Column */}
          <div className="xl:col-span-2 space-y-8">
            {/* Spending Breakdown */}
            <div className="glass p-10 rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 border border-white/20 animate-fadeInUp" style={{animationDelay: '0.4s'}}>
              <h3 className="text-3xl font-black mb-10 flex items-center gap-4 text-gray-900 dark:text-white">
                <BarChart3 className="w-10 h-10" />
                Spending Breakdown
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="h-96 lg:h-[450px]">
                  <Doughnut 
                    data={pieData} 
                    options={{ 
                      maintainAspectRatio: false, 
                      plugins: { 
                        legend: { 
                          position: 'bottom' as const,
                          labels: {
                            padding: 40,
                            usePointStyle: true,
                            font: { size: 14, weight: '600' }
                          }
                        },
                        tooltip: {
                          backgroundColor: 'rgba(0,0,0,0.8)',
                          titleColor: 'white',
                          bodyColor: 'white',
                          borderColor: 'rgba(255,255,255,0.2)',
                          borderWidth: 1,
                          cornerRadius: 12,
                        }
                      }
                    }} 
                  />
                </div>
                <div className="space-y-6">
                  {categoryExpenses.slice(0, 5).map((cat, idx) => (
                    <div key={cat.label} className="flex items-center gap-4 p-4 rounded-xl bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm hover:bg-white/70 dark:hover:bg-slate-800/70 transition-all">
                      <div className="w-4 h-4 rounded-full" style={{backgroundColor: ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6'][idx]}}></div>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900 dark:text-white">{cat.label}</p>
                        <p className="text-2xl font-black text-primary">${cat.value.toLocaleString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">{((cat.value / summary.expenses * 100) || 0).toFixed(1)}%</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Balance Trend */}
            <div className="glass p-10 rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 border border-white/20 animate-fadeInUp" style={{animationDelay: '0.5s'}}>
              <h3 className="text-3xl font-black mb-10 flex items-center gap-4 text-gray-900 dark:text-white">
                <TrendingUp className="w-10 h-10" />
                Balance Trend
              </h3>
              <div className="h-[450px]">
                <Line 
                  data={trendData} 
                  options={{ 
                    maintainAspectRatio: false,
                    responsive: true,
                    plugins: {
                      legend: {
                        labels: { font: { size: 16, weight: '600' } }
                      },
                      tooltip: {
                        backgroundColor: 'rgba(15, 23, 42, 0.9)',
                        titleColor: '#f8fafc',
                        bodyColor: '#f1f5f9',
                        borderColor: '#475569',
                        borderWidth: 1,
                        cornerRadius: 12,
                      }
                    },
                    scales: {
                      y: {
                        beginAtZero: false,
                        grid: { color: 'rgba(0,0,0,0.05)' },
                        ticks: { font: { size: 14 } }
                      },
                      x: {
                        grid: { color: 'rgba(0,0,0,0.05)' },
                        ticks: { font: { size: 14 } }
                      }
                    },
                    animation: {
                      duration: 2000,
                      easing: 'easeInOutQuart'
                    }
                  }} 
                />
              </div>
            </div>
          </div>
        </div>

        {/* Transactions */}
        <div className="max-w-7xl mx-auto animate-fadeInUp" style={{animationDelay: '0.6s'}}>
          <div className="glass p-10 rounded-3xl shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-500 mb-16">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12">
              <div className="flex items-center gap-4">
                <Users className="w-12 h-12 text-primary p-3 bg-primary/10 rounded-2xl" />
                <div>
                  <h3 className="text-4xl font-black text-gray-900 dark:text-white">Transactions</h3>
                  <p className="text-xl text-muted-foreground">{filteredTransactions.length} records</p>
                </div>
              </div>

              {role === 'admin' && (
                <button className="btn-primary flex items-center gap-3 group hover:scale-105 shadow-2xl">
                  <Plus className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                  Add Transaction
                </button>
              )}
            </div>

            {/* Filters */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12 p-8 bg-white/60 dark:bg-slate-800/40 backdrop-blur-xl rounded-3xl border border-white/30">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search transactions..."
                  value={filters.search}
                  onChange={(e) => setFilters({ search: e.target.value })}
                  className="w-full pl-12 pr-6 py-4 border border-muted rounded-2xl bg-background/80 backdrop-blur-sm focus:ring-4 focus:ring-primary/30 focus:border-primary transition-all duration-300 font-semibold text-lg"
                />
              </div>
              <select
                value={filters.category}
                onChange={(e) => setFilters({ category: e.target.value })}
                className="p-4 border border-muted rounded-2xl bg-background/80 backdrop-blur-sm focus:ring-4 focus:ring-primary/30 focus:border-primary transition-all font-semibold text-lg"
              >
                <option value="">All Categories</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <select
                value={filters.type}
                onChange={(e) => setFilters({ type: e.target.value as 'all' | 'income' | 'expense' })}
                className="p-4 border border-muted rounded-2xl bg-background/80 backdrop-blur-sm focus:ring-4 focus:ring-primary/30 focus:border-primary transition-all font-semibold text-lg"
              >
                <option value="all">All Types</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
              <div className="flex gap-3 p-2">
                <button
                  onClick={() => setFilters({ sortBy: 'date', sortOrder: 'desc' })}
                  className="flex-1 btn-secondary flex items-center justify-center gap-2 text-lg hover:scale-105"
                >
                  📅 Date
                </button>
                <button
                  onClick={() => setFilters({ sortBy: 'amount', sortOrder: 'desc' })}
                  className="flex-1 btn-secondary flex items-center justify-center gap-2 text-lg hover:scale-105"
                >
                  💰 Amount
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-hidden rounded-2xl border border-border bg-white/70 dark:bg-slate-800/50 backdrop-blur-xl shadow-2xl">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-800/50 dark:to-slate-700/50">
                    <tr>
                      <th className="p-6 text-left font-bold text-xl text-gray-900 dark:text-white tracking-tight">Date</th>
                      <th className="p-6 text-left font-bold text-xl text-gray-900 dark:text-white tracking-tight">Description</th>
                      <th className="p-6 text-left font-bold text-xl text-gray-900 dark:text-white tracking-tight">Category</th>
                      <th className="p-6 text-left font-bold text-xl text-gray-900 dark:text-white tracking-tight">Type</th>
                      <th className="p-6 text-left font-bold text-xl text-gray-900 dark:text-white tracking-tight">Amount</th>
                      {role === 'admin' && <th className="p-6 text-left font-bold text-xl text-gray-900 dark:text-white tracking-tight">Actions</th>}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTransactions.map((transaction) => (
                      <tr key={transaction.id} className="group hover:bg-white/50 dark:hover:bg-slate-700/50 transition-all border-b border-border/50 last:border-b-0">
                        <td className="p-6 font-mono text-lg font-semibold">{transaction.date}</td>
                        <td className="p-6 font-semibold text-gray-900 dark:text-white max-w-md">{transaction.description}</td>
                        <td className="p-6">
                          <span className="px-4 py-2 rounded-full text-sm font-bold bg-gradient-to-r from-blue-100 to-blue-200 dark:from-blue-900/50 dark:to-blue-800/50 text-blue-800 dark:text-blue-200 group-hover:scale-105 transition-transform">
                            {transaction.category}
                          </span>
                        </td>
                        <td className="p-6">
                          <span className={`px-4 py-2 rounded-full text-sm font-bold shadow-lg ${
                            transaction.type === 'income' 
                              ? 'bg-gradient-to-r from-emerald-100 to-emerald-200 text-emerald-800 shadow-emerald-300/50 dark:from-emerald-900/50 dark:to-emerald-800/50 dark:text-emerald-200' 
                              : 'bg-gradient-to-r from-rose-100 to-rose-200 text-rose-800 shadow-rose-300/50 dark:from-rose-900/50 dark:to-rose-800/50 dark:text-rose-200'
                          } group-hover:scale-105 transition-all`}>
                            {transaction.type.toUpperCase()}
                          </span>
                        </td>
                        <td className="p-6">
                          <span className={`text-2xl font-black shadow-lg px-4 py-2 rounded-xl ${
                            transaction.type === 'income' 
                              ? 'bg-gradient-to-r from-emerald-100 to-emerald-200 text-emerald-800 shadow-emerald-400/50' 
                              : 'bg-gradient-to-r from-rose-100 to-rose-200 text-rose-800 shadow-rose-400/50'
                          }`}>
                            {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toLocaleString()}
                          </span>
                        </td>
                        {role === 'admin' && (
                          <td className="p-6">
                            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                              <button className="p-3 hover:bg-blue-100 dark:hover:bg-blue-900/50 rounded-2xl hover:scale-110 transition-all shadow-lg hover:shadow-xl backdrop-blur-sm border border-blue-200 dark:border-blue-800/50">
                                <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                                  <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                                </svg>
                              </button>
                              <button className="p-3 hover:bg-rose-100 dark:hover:bg-rose-900/50 rounded-2xl hover:scale-110 transition-all shadow-lg hover:shadow-xl backdrop-blur-sm border border-rose-200 dark:border-rose-800/50">
                                <svg className="w-5 h-5 text-rose-600" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8z" clipRule="evenodd" />
                                </svg>
                              </button>
                            </div>
                          </td>
                        )}
                      </tr>
                    ))}
                    {filteredTransactions.length === 0 && (
                      <tr>
                        <td colSpan={role === 'admin' ? 6 : 5} className="p-20 text-center">
                          <div className="max-w-md mx-auto">
                            <div className="w-28 h-28 bg-gradient-to-br from-muted to-muted-foreground/10 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl backdrop-blur-sm">
                              <BarChart3 className="w-16 h-16 text-muted-foreground opacity-50" />
                            </div>
                            <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">No Transactions Found</h4>
                            <p className="text-lg text-muted-foreground mb-8">Your current filters returned no results. Try adjusting the search criteria above.</p>
                            <button 
                              onClick={() => setFilters({ search: '', category: '', type: 'all', sortBy: 'date', sortOrder: 'desc' })}
                              className="btn-secondary w-full max-w-sm mx-auto flex items-center justify-center gap-3"
                            >
                              <Filter className="w-5 h-5" />
                              Clear All Filters
                            </button>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Insights */}
        <div className="max-w-7xl mx-auto animate-fadeInUp" style={{animationDelay: '0.7s'}}>
          <div className="glass p-12 rounded-3xl shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-500 mb-20">
            <h3 className="text-4xl font-black mb-12 flex items-center gap-4 text-gray-900 dark:text-white justify-center">
              <Users className="w-14 h-14" />
              Intelligence Insights
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="group cursor-default p-8 rounded-2xl bg-gradient-to-b from-white/70 to-white/30 dark:from-slate-800/60 dark:to-slate-700/40 backdrop-blur-xl border border-white/40 hover:shadow-2xl transition-all hover:-translate-y-2">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-4 bg-gradient-to-br from-orange-400 to-orange-500 rounded-2xl shadow-xl animate-pulseGlow">
                    <BarChart3 className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-muted-foreground uppercase tracking-wide group-hover:text-primary transition-colors">Top Spender</p>
                  </div>
                </div>
                <div>
                  <div className="text-4xl font-black text-gray-900 dark:text-white mb-2">{highestCategory.label}</div>
                  <div className="text-2xl font-bold text-primary group-hover:scale-105 transition-transform">${highestCategory.value.toLocaleString()}</div>
                </div>
              </div>

              <div className="group cursor-default p-8 rounded-2xl bg-gradient-to-b from-emerald-50/80 to-emerald-100/60 dark:from-emerald-900/40 dark:to-emerald-800/30 backdrop-blur-xl border border-emerald-200/50 hover:shadow-2xl transition-all hover:-translate-y-2">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-4 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl shadow-xl">
                    <TrendingUp className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-muted-foreground uppercase tracking-wide group-hover:text-emerald-700 transition-colors">Income Ratio</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-4xl font-black text-emerald-700 dark:text-emerald-400 mb-2">
                    {((summary.income / (summary.income + summary.expenses) * 100) || 0).toFixed(1)}%
                  </div>
                  <div className="text-xl text-emerald-600 dark:text-emerald-400 font-bold">of total flow</div>
                </div>
              </div>

              <div className="group cursor-default p-8 rounded-2xl bg-gradient-to-b from-blue-50/80 to-blue-100/60 dark:from-blue-900/40 dark:to-blue-800/30 backdrop-blur-xl border border-blue-200/50 hover:shadow-2xl transition-all hover:-translate-y-2">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-4 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl shadow-xl">
                    <DollarSign className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-muted-foreground uppercase tracking-wide group-hover:text-blue-700 transition-colors">Avg Spend</p>
                  </div>
                </div>
                <div>
                  <div className="text-4xl font-black text-blue-700 dark:text-blue-400 mb-2">
                    ${Math.round(summary.expenses / (filteredTransactions.filter((t: any) => t.type === 'expense').length || 1)).toLocaleString()}
                  </div>
                  <div className="text-xl text-blue-600 dark:text-blue-400 font-bold">per expense</div>
                </div>
              </div>

              <div className="group cursor-default p-8 rounded-2xl bg-gradient-to-b from-purple-50/80 to-indigo-100/60 dark:from-purple-900/40 dark:to-indigo-800/30 backdrop-blur-xl border border-purple-200/50 hover:shadow-2xl transition-all hover:-translate-y-2">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-4 bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl shadow-xl animate-pulseGlow">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-muted-foreground uppercase tracking-wide group-hover:text-purple-700 transition-colors">Growth Trend</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-4xl font-black text-green-600 dark:text-green-400 mb-2">↑ 12.4%</div>
                  <div className="text-xl text-purple-600 dark:text-purple-400 font-bold">month-over-month</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
