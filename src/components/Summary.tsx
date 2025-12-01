import type { TransactionSummary } from '../types/index.ts';

interface SummaryProps {
  summary: TransactionSummary;
}

const Summary = ({ summary }: SummaryProps) => {
  return (
    <div className="summary-cards">
      <div className="summary-card income">
        <div className="summary-icon">📈</div>
        <div className="summary-content">
          <h3>Total Income</h3>
          <p className="summary-amount">₹{summary.totalIncome.toFixed(2)}</p>
        </div>
      </div>

      <div className="summary-card expense">
        <div className="summary-icon">📉</div>
        <div className="summary-content">
          <h3>Total Expense</h3>
          <p className="summary-amount">₹{summary.totalExpense.toFixed(2)}</p>
        </div>
      </div>

      <div className="summary-card balance">
        <div className="summary-icon">💰</div>
        <div className="summary-content">
          <h3>Balance</h3>
          <p className={`summary-amount ${summary.balance >= 0 ? 'positive' : 'negative'}`}>
            ₹{summary.balance.toFixed(2)}
          </p>
        </div>
      </div>

      <div className="summary-card count">
        <div className="summary-icon">📊</div>
        <div className="summary-content">
          <h3>Transactions</h3>
          <p className="summary-amount">{summary.transactionCount}</p>
        </div>
      </div>
    </div>
  );
};

export default Summary;
