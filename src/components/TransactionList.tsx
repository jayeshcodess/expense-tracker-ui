import type { Transaction } from '../types/index.ts';

interface TransactionListProps {
  transactions: Transaction[];
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: number) => void;
}

const TransactionList = ({ transactions, onEdit, onDelete }: TransactionListProps) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getCurrencySymbol = (currency: string) => {
    const symbols: { [key: string]: string } = {
      INR: '₹',
      USD: '$',
      EUR: '€',
      GBP: '£',
      JPY: '¥',
    };
    return symbols[currency] || currency;
  };

  if (transactions.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-message">No transactions found. Add your first transaction!</p>
      </div>
    );
  }

  return (
    <div className="transactions-container">
      <h2>Recent Transactions</h2>
      <div className="transactions-list">
        {transactions.map((transaction) => (
          <div
            key={transaction.id}
            className={`transaction-item ${transaction.type}`}
          >
            <div className="transaction-info">
              <div className="transaction-header">
                <h3 className="transaction-title">{transaction.title}</h3>
                <span className={`transaction-type ${transaction.type}`}>
                  {transaction.type === 'income' ? '↑' : '↓'} {transaction.type}
                </span>
              </div>
              <div className="transaction-details">
                <span className="transaction-category">
                  📁 {transaction.category.name}
                </span>
                <span className="transaction-date">
                  📅 {formatDate(transaction.createdAt)}
                </span>
              </div>
            </div>
            <div className="transaction-right">
              <p className={`transaction-amount ${transaction.type}`}>
                {transaction.type === 'expense' ? '-' : '+'}
                {getCurrencySymbol(transaction.currency)}
                {Number(transaction.amount).toFixed(2)}
              </p>
              <div className="transaction-actions">
                <button
                  onClick={() => onEdit(transaction)}
                  className="btn btn-secondary btn-sm"
                  title="Edit"
                >
                  ✏️
                </button>
                <button
                  onClick={() => onDelete(transaction.id)}
                  className="btn btn-danger btn-sm"
                  title="Delete"
                >
                  🗑️
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransactionList;
