import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function Home() {
  const [expenses, setExpenses] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    fetch('http://localhost:3000/expenses')
      .then(res => res.json())
      .then(data => {
        setExpenses(data);
        const sum = data.reduce((acc, curr) => acc + curr.amount, 0);
        setTotal(sum);
      })
      .catch(err => console.error("Error:", err));
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Delete this expense?")) {
      fetch(`http://localhost:3000/expenses/${id}`, { method: 'DELETE' })
        .then(() => {
          const newExpenses = expenses.filter(exp => exp.id !== id);
          setExpenses(newExpenses);
          setTotal(newExpenses.reduce((acc, curr) => acc + curr.amount, 0));
        });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 relative pb-24">
      
      {/* 1. Top Decoration Background */}
      <div className="bg-indigo-600 h-40 rounded-b-[30px] relative z-0"></div>

      {/* 2. Floating Balance Card */}
      <div className="max-w-md mx-auto px-4 -mt-20 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl p-6 text-center border border-gray-100">
          <h2 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Total Spent</h2>
          <h1 className="text-4xl font-extrabold text-gray-800 mt-2">${total.toFixed(2)}</h1>
        </div>

        {/* 3. Transaction List */}
        <div className="mt-8">
          <h3 className="text-gray-500 font-bold text-sm mb-4 px-2">RECENT TRANSACTIONS</h3>
          
          <div className="space-y-3">
            {expenses.map(expense => (
              <div key={expense.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
                
                {/* Left: Icon & Text */}
                <div className="flex items-center gap-4">
                  <div className="bg-indigo-50 w-10 h-10 rounded-full flex items-center justify-center text-indigo-500">
                    {/* Shopping Bag Icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                      <path fillRule="evenodd" d="M7.5 6v.75H5.513c-.96 0-1.764.724-1.865 1.679l-1.263 12A1.875 1.875 0 0 0 4.25 22.5h15.5a1.875 1.875 0 0 0 1.865-2.071l-1.263-12a1.875 1.875 0 0 0-1.865-1.679H16.5V6a4.5 4.5 0 1 0-9 0ZM12 3a3 3 0 0 0-3 3v.75h6V6a3 3 0 0 0-3-3Zm-3 8.25a3 3 0 1 0 6 0v-.75a.75.75 0 0 1 1.5 0v.75a4.5 4.5 0 1 1-9 0v-.75a.75.75 0 0 1 1.5 0v.75Z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 text-sm">{expense.title}</h4>
                    <p className="text-xs text-gray-400">{expense.date}</p>
                  </div>
                </div>

                {/* Right: Amount & Actions */}
                <div className="flex items-center gap-4">
                  <span className="font-bold text-gray-800">-${expense.amount}</span>
                  
                  {/* Edit Icon */}
                  <Link to={`/edit/${expense.id}`} className="text-gray-400 hover:text-indigo-600">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                    </svg>
                  </Link>

                  {/* Delete Icon */}
                  <button onClick={() => handleDelete(expense.id)} className="text-gray-400 hover:text-red-500">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                    </svg>
                  </button>
                </div>

              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Floating Action Button (FAB) - Bottom Right */}
      <Link to="/add" className="fixed bottom-6 right-6 bg-indigo-600 text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center hover:bg-indigo-700 transition hover:scale-110">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
      </Link>

    </div>
  );
}

export default Home;