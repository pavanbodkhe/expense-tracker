import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const TransactionContext = createContext();

export const TransactionProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({ totalIncome: 0, totalExpense: 0, balance: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Get transactions
  const getTransactions = async (filters = {}) => {
    try {
      const queryParams = new URLSearchParams(filters).toString();
      const res = await axios.get(`/api/transactions?${queryParams}`);
      setTransactions(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Error fetching transactions');
    }
  };

  // Get summary
  const getSummary = async () => {
    try {
      const res = await axios.get('/api/transactions/summary');
      setSummary(res.data);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Error fetching summary');
      setLoading(false);
    }
  };

  // Add transaction
  const addTransaction = async (transaction) => {
    try {
      const res = await axios.post('/api/transactions', transaction);
      setTransactions([res.data, ...transactions]);
      await getSummary(); // Refresh summary
      return true;
    } catch (err) {
      setError(err.response?.data?.message || 'Error adding transaction');
      return false;
    }
  };

  // Delete transaction
  const deleteTransaction = async (id) => {
    try {
      await axios.delete(`/api/transactions/${id}`);
      setTransactions(transactions.filter((t) => t._id !== id));
      await getSummary();
      return true;
    } catch (err) {
      setError(err.response?.data?.message || 'Error deleting transaction');
      return false;
    }
  };

  // Initial load
  useEffect(() => {
    getTransactions();
    getSummary();
  }, []);

  return (
    <TransactionContext.Provider value={{
      transactions,
      summary,
      loading,
      error,
      getTransactions,
      addTransaction,
      deleteTransaction
    }}>
      {children}
    </TransactionContext.Provider>
  );
};
