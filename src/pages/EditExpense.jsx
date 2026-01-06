import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';

function EditExpense() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(true);

  // Fetch the existing data to fill the form
  useEffect(() => {
    fetch(`http://localhost:3000/expenses/${id}`)
      .then(res => res.json())
      .then(data => {
        setTitle(data.title);
        setAmount(data.amount);
        setLoading(false);
      })
      .catch(err => console.error("Error fetching expense:", err));
  }, [id]);

  const handleUpdate = (e) => {
    e.preventDefault();
    const updatedExpense = { 
      title, 
      amount: parseFloat(amount), 
      date: new Date().toLocaleDateString() // Updates date to today
    };

    fetch(`http://localhost:3000/expenses/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedExpense)
    }).then(() => {
      navigate('/');
    });
  };

  if (loading) return <div className="text-center mt-20 text-gray-500">Loading details...</div>;

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      {/* Main Card */}
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 border border-gray-100 relative overflow-hidden">
        
        {/* Top Decoration */}
        <div className="absolute top-0 left-0 w-full h-2 bg-indigo-500"></div>

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-800">Edit Transaction</h1>
          <p className="text-gray-400 text-sm mt-2">Update your expense details below.</p>
        </div>

        <form onSubmit={handleUpdate} className="space-y-6">
          {/* Title Input */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-2 tracking-wide">Expense Name</label>
            <input 
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-800 font-medium outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition"
              value={title} 
              onChange={(e) => setTitle(e.target.value)} 
              placeholder="e.g. Grocery"
              required
            />
          </div>

          {/* Amount Input */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-2 tracking-wide">Amount ($)</label>
            <input 
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-800 font-medium outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition"
              type="number" 
              value={amount} 
              onChange={(e) => setAmount(e.target.value)} 
              placeholder="0.00"
              required
            />
          </div>
          
          {/* Buttons */}
          <div className="pt-4 space-y-3">
            <button className="w-full bg-indigo-600 text-white font-bold text-lg py-3 rounded-xl shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:shadow-xl transition transform hover:-translate-y-0.5">
              Save Changes
            </button>
            
            <Link to="/" className="block w-full text-center py-3 text-gray-500 font-semibold rounded-xl hover:bg-gray-100 transition">
              Cancel
            </Link>
          </div>
        </form>

      </div>
    </div>
  );
}

export default EditExpense;