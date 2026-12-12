import { createContext, useContext, useReducer, useEffect, useRef } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const ReadingListContext = createContext();

function readingListReducer(state, action) {
  switch (action.type) {
    case 'SET_LIST':   return action.payload;
    case 'ADD_BOOK':   return state.some(b => b.id === action.payload.id)
                        ? state
                        : [...state, action.payload];
    case 'REMOVE_BOOK':return state.filter(b => b.id !== action.payload);
    case 'CLEAR_LIST': return [];
    default:           return state;
  }
}

export function ReadingListProvider({ children }) {
  // CORE: restore from localStorage on first render
  const [readingList, dispatch] = useReducer(
    readingListReducer,
    JSON.parse(localStorage.getItem('readingList')) || []
  );
  const { token } = useAuth();
  const mergedFor = useRef(null); // prevents re-merging on every render

  // CORE: persist to localStorage on every change
  useEffect(() => {
    localStorage.setItem('readingList', JSON.stringify(readingList));
  }, [readingList]);

  // STRETCH: on login, merge guest localStorage list into the account
  useEffect(() => {
    if (!token || mergedFor.current === token) return;
    mergedFor.current = token;

    const guestIds = new Set(readingList.map(b => b.id));

    axios.get(`${import.meta.env.VITE_API_URL}/reading-list`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => {
        const serverBooks = res.data;
        const serverIds = new Set(serverBooks.map(b => b.id));

        // push guest-only books to the backend so nothing is lost
        const toSave = readingList.filter(b => !serverIds.has(b.id));
        toSave.forEach(b =>
          axios.post(`${import.meta.env.VITE_API_URL}/reading-list`,
            { bookId: b.id }, { headers: { Authorization: `Bearer ${token}` } }).catch(() => {})
        );

        // union server + guest = merged list
        const merged = [...serverBooks, ...readingList.filter(b => !serverIds.has(b.id))];
        dispatch({ type: 'SET_LIST', payload: merged });
      })
      .catch(err => console.error('Merge on login failed', err));
  }, [token]); // eslint-disable-line react-hooks/exhaustive-deps

  const addBook = async (book) => {
    dispatch({ type: 'ADD_BOOK', payload: book });           // optimistic UI
    if (token) {
      try { await axios.post(`${import.meta.env.VITE_API_URL}/reading-list`,
        { bookId: book.id }, { headers: { Authorization: `Bearer ${token}` } }); }
      catch (e) { console.error(e); }
    }
  };

  const removeBook = async (bookId) => {
    dispatch({ type: 'REMOVE_BOOK', payload: bookId });
    if (token) {
      try { await axios.delete(`${import.meta.env.VITE_API_URL}/reading-list/${bookId}`,
        { headers: { Authorization: `Bearer ${token}` } }); }
      catch (e) { console.error(e); }
    }
  };

  const clearList = () => dispatch({ type: 'CLEAR_LIST' });

  return (
    <ReadingListContext.Provider value={{ readingList, addBook, removeBook, clearList }}>
      {children}
    </ReadingListContext.Provider>
  );
}

export function useReadingList() {
  const ctx = useContext(ReadingListContext);
  if (!ctx) throw new Error('useReadingList must be inside ReadingListProvider');
  return ctx;
}