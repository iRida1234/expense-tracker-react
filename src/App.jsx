import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AddExpense from './pages/AddExpense';
import EditExpense from './pages/EditExpense'; // Don't forget to import this!

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddExpense />} />
        {/* The :id part is dynamic (e.g., /edit/1 or /edit/5) */}
        <Route path="/edit/:id" element={<EditExpense />} />
      </Routes>
    </div>
  );
}

export default App;