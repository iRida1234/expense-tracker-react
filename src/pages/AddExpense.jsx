import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function AddExpense() {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const newExpense = { title, amount: parseFloat(amount), date: new Date().toLocaleDateString() };

    fetch('http://localhost:3000/expenses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newExpense)
    }).then(() => navigate('/'));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center px-6">
      <div className="max-w-md w-full mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Add Expense</h1>
        <p className="text-gray-500 mb-8">Track where your money is going.</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Expense Title</label>
            <input 
              className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition shadow-sm"
              placeholder="e.g. Starbucks Coffee"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          {/* Amount Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Amount ($)</label>
            <input 
              className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition shadow-sm"
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>

          {/* Save Button */}
          <button className="w-full bg-indigo-600 text-white font-bold text-lg py-4 rounded-xl shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition active:scale-[0.98]">
            Save Transaction
          </button>
        </form>

        <Link to="/" className="block text-center mt-6 text-gray-400 hover:text-gray-600 font-medium transition">
          Cancel
        </Link>
      </div>
    </div>
  );
}

export default AddExpense;