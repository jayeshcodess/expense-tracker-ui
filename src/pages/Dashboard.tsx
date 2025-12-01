import { useState, useEffect } from 'react';
import { transactionAPI, categoryAPI } from '../services/api.ts';
import type { Transaction, Category, TransactionSummary } from '../types/index.ts';
import TransactionList from '../components/TransactionList.tsx';
import TransactionForm from '../components/TransactionForm.tsx';
import Summary from '../components/Summary.tsx';

const Dashboard = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [summary, setSummary] = useState<TransactionSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filterType, setFilterType] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<number | undefined>();
  const [showForm, setShowForm] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  useEffect(() => {
    fetchData();
  }, [filterType, filterCategory]);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      const [transactionsData, categoriesData, summaryData] = await Promise.all([
        transactionAPI.getAll(
          filterType !== 'all' || filterCategory
            ? {
                type: filterType !== 'all' ? filterType : undefined,
                categoryId: filterCategory,
              }
            : undefined
        ),
        categoryAPI.getAll(),
        transactionAPI.getSummary(),
      ]);

      setTransactions(transactionsData);
      setCategories(categoriesData);
      setSummary(summaryData);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch data');
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTransaction = () => {
    setEditingTransaction(null);
    setShowForm(true);
  };

  const handleEditTransaction = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setShowForm(true);
  };

  const handleDeleteTransaction = async (id: number) => {
    if (!confirm('Are you sure you want to delete this transaction?')) return;

    try {
      await transactionAPI.delete(id);
      await fetchData();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to delete transaction');
    }
  };

  const handleFormSubmit = async () => {
    setShowForm(false);
    setEditingTransaction(null);
    await fetchData();
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingTransaction(null);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-message">Error: {error}</p>
        <button onClick={fetchData}>Retry</button>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>💰 Expense Tracker</h1>
        <button className="btn btn-primary" onClick={handleAddTransaction}>
          + Add Transaction
        </button>
      </header>

      {summary && <Summary summary={summary} />}

      <div className="filters">
        <div className="filter-group">
          <label>Type:</label>
          <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Category:</label>
          <select
            value={filterCategory || ''}
            onChange={(e) => setFilterCategory(e.target.value ? Number(e.target.value) : undefined)}
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {(filterType !== 'all' || filterCategory) && (
          <button
            className="btn btn-secondary"
            onClick={() => {
              setFilterType('all');
              setFilterCategory(undefined);
            }}
          >
            Clear Filters
          </button>
        )}
      </div>

      <TransactionList
        transactions={transactions}
        onEdit={handleEditTransaction}
        onDelete={handleDeleteTransaction}
      />

      {showForm && (
        <TransactionForm
          categories={categories}
          transaction={editingTransaction}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
        />
      )}
    </div>
  );
};

export default Dashboard;
