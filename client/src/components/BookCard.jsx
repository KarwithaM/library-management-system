import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

function BookCard({ book }) {
  const { readingList, addBook, removeBook } = useReadingList(); 
  const inList = readingList.some((b) => b.id === book.id);

  const handleToggle = async (e) => {
    e.preventDefault();      // button lives inside a <Link>; stop it navigating
    e.stopPropagation();
    if (inList) {
      await removeBook(book.id);
    } else {
      await addBook(book);
    }
  };

  return (
    <Link to={`/books/${book.id}`} className="block no-underline text-inherit">
      <div className="border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow bg-white h-full">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">{book.title}</h2>
        <p className="text-gray-600 mb-1">by {book.author}</p>
        <p className="text-sm text-blue-600 font-medium mb-3">{book.genre?.name || 'Unknown Genre'}</p>
        <div className="flex justify-between items-center text-sm text-gray-500 mb-3">
          <span>Available: {book.availableCopies} / {book.totalCopies}</span>
          <span className="bg-gray-100 px-2 py-1 rounded">ID: {book.id}</span>
        </div>
        <button
          onClick={handleToggle}
          className={`w-full py-2 rounded-md text-sm font-medium transition ${
            inList ? 'bg-green-100 text-green-700 hover:bg-green-200'
                   : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          {inList ? '✓ In Reading List' : '+ Add to List'}
        </button>
      </div>
    </Link>
  );
}
export default BookCard;