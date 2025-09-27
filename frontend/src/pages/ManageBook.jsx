import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Spinner from '../components/Spinner';
import { Link } from 'react-router-dom';
import { MdOutlineAddBox } from 'react-icons/md';
import BooksTable from '../components/home/BooksTable';
import BooksCard from '../components/home/BooksCard';
import BackButton from '../components/BackButton';

const ManageBooks = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showType, setShowType] = useState('table');

  useEffect(() => {
    setLoading(true);
    axios
      .get('http://localhost:5555/books')
      .then((response) => {
        const booksData = response.data?.data || response.data;
        setBooks(booksData);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Failed to fetch books:', error);
        setLoading(false);
      });
  }, []);

  return (
    <div className='p-4'>
      <BackButton />
      <div className='flex justify-center items-center gap-x-4'>
        <button
          className={`px-4 py-1 rounded-lg ${showType === 'table' ? 'bg-sky-600 text-white' : 'bg-sky-300 hover:bg-sky-600'}`}
          onClick={() => setShowType('table')}
        >
          Table
        </button>
        <button
          className={`px-4 py-1 rounded-lg ${showType === 'card' ? 'bg-sky-600 text-white' : 'bg-sky-300 hover:bg-sky-600'}`}
          onClick={() => setShowType('card')}
        >
          Card
        </button>
      </div>

      <div className='flex justify-between items-center mt-8'>
        <h1 className='text-3xl'>Books List</h1>
        <Link to='/admin/books/create'>
          <MdOutlineAddBox className='text-sky-800 text-4xl' title='Add New Book' />
        </Link>
      </div>

      {loading ? (
        <Spinner />
      ) : books.length === 0 ? (
        <p className='text-center mt-10 text-gray-500'>No books found.</p>
      ) : showType === 'table' ? (
        <BooksTable books={books} />
      ) : (
        <BooksCard books={books} />
      )}
    </div>
  );
};

export default ManageBooks;
