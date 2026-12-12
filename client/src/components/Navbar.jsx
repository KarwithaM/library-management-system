import { Link, useNavigate } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { readingList, clearList } = useReadingList();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center sticky top-0 z-10">
      <Link to="/" className="text-xl font-bold text-gray-800 no-underline">📚 Library</Link>
      <div className="flex items-center gap-5">
        {readingList.length > 0 && (
  <button onClick={clearList}
    className="text-gray-500 hover:text-red-600 text-sm no-underline">
    Clear
  </button>
)}
        <Link to="/reading-list" className="text-gray-700 no-underline hover:text-blue-600">
          Reading List <span className="bg-blue-600 text-white rounded-full px-2 py-0.5 text-sm">{readingList.length}</span>
        </Link>
        {user?.token ? (
          <button onClick={() => { logout(); navigate('/'); }}
            className="text-red-600 hover:underline">Logout</button>
        ) : (
          <Link to="/login" className="text-blue-600 no-underline hover:underline">Login</Link>
        )}
      </div>
    </nav>
  );
}
export default Navbar;