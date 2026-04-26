import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from './context/AuthContext';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';

// Components
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

// Transaction Provider
import { TransactionProvider } from './context/TransactionContext';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  
  if (loading) return <div className="flex h-screen items-center justify-center">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  
  return children;
};

function App() {
  const { user } = useContext(AuthContext);

  return (
    <Router>
      <div className="flex h-screen overflow-hidden bg-gray-50">
        {user && <Sidebar />}
        <div className="relative flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
          {user && <Navbar />}
          <main className="w-full grow p-6">
            <Routes>
              <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
              <Route path="/register" element={!user ? <Register /> : <Navigate to="/" />} />
              
              <Route path="/" element={
                <ProtectedRoute>
                  <TransactionProvider>
                    <Dashboard />
                  </TransactionProvider>
                </ProtectedRoute>
              } />
              
              <Route path="/transactions" element={
                <ProtectedRoute>
                  <TransactionProvider>
                    <Transactions />
                  </TransactionProvider>
                </ProtectedRoute>
              } />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
