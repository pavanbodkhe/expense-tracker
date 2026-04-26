import React, { useContext, useState } from 'react';
import { TransactionContext } from '../context/TransactionContext';
import { format } from 'date-fns';
import { Trash2, Search, Filter } from 'lucide-react';

const Transactions = () => {
  const { transactions, deleteTransaction, getTransactions, loading } = useContext(TransactionContext);
  
  const [filters, setFilters] = useState({
    keyword: '',
    type: '',
    category: ''
  });

  const handleFilterChange = (e) => {
    const newFilters = { ...filters, [e.target.name]: e.target.value };
    setFilters(newFilters);
    getTransactions(newFilters);
  };

  const categories = ['Food', 'Travel', 'Bills', 'Shopping', 'Salary', 'Entertainment', 'Health', 'Other', 'Lent', 'Borrowed'];

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Transactions</h1>
        <p className="text-sm text-gray-500">Manage your income and expenses</p>
      </div>

      {/* Filters */}
      <div className="glass-card p-4 flex flex-col sm:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            name="keyword"
            placeholder="Search transactions..."
            value={filters.keyword}
            onChange={handleFilterChange}
            className="w-full rounded-lg border border-gray-300 pl-9 pr-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
          />
        </div>
        
        <div className="flex gap-4 w-full sm:w-auto">
          <select
            name="type"
            value={filters.type}
            onChange={handleFilterChange}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 flex-1 sm:flex-none min-w-[120px]"
          >
            <option value="">All Types</option>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
          
          <select
            name="category"
            value={filters.category}
            onChange={handleFilterChange}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 flex-1 sm:flex-none min-w-[140px]"
          >
            <option value="">All Categories</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {/* Transactions List */}
      <div className="glass-card flex-1 overflow-hidden flex flex-col">
        {loading ? (
          <div className="flex-1 flex items-center justify-center p-8 text-gray-500">Loading transactions...</div>
        ) : transactions.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-gray-500">
            <Filter className="h-12 w-12 text-gray-300 mb-3" />
            <p>No transactions found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left text-sm text-gray-600">
              <thead className="bg-gray-50 text-xs uppercase text-gray-700 sticky top-0">
                <tr>
                  <th scope="col" className="px-6 py-4 font-medium">Title</th>
                  <th scope="col" className="px-6 py-4 font-medium">Category</th>
                  <th scope="col" className="px-6 py-4 font-medium">Date</th>
                  <th scope="col" className="px-6 py-4 font-medium text-right">Amount</th>
                  <th scope="col" className="px-6 py-4 font-medium text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {transactions.map((t) => (
                  <tr key={t._id} className="hover:bg-primary-50 hover:shadow-[0_4px_15px_-3px_rgba(0,0,0,0.1)] transition-all duration-300 relative z-0 hover:z-10">
                    <td className="px-6 py-4 font-medium text-gray-900">
                      {t.title}
                      {t.friendName && (
                        <span className="ml-2 text-xs text-gray-500 font-normal">
                          ({t.category === 'Lent' ? 'to' : 'from'} {t.friendName})
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${t.type === 'income' ? 'bg-emerald-100 text-emerald-700' : 'bg-primary-100 text-primary-700'}`}>
                        {t.category}
                      </span>
                    </td>
                    <td className="px-6 py-4">{format(new Date(t.date), 'MMM dd, yyyy')}</td>
                    <td className={`px-6 py-4 text-right font-medium ${t.type === 'income' ? 'text-emerald-600' : 'text-gray-900'}`}>
                      {t.type === 'income' ? '+' : '-'}₹{t.amount.toFixed(2)}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => deleteTransaction(t._id)}
                        className="inline-flex items-center rounded-md p-2 text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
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
};

export default Transactions;
