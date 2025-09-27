import { Link } from 'react-router-dom';
import { PiBookOpenTextLight } from 'react-icons/pi';
import { BiUserCircle, BiShow } from 'react-icons/bi';
import { AiOutlineEdit } from 'react-icons/ai';
import { BsInfoCircle } from 'react-icons/bs';
import { MdOutlineDelete } from 'react-icons/md';
import { useState } from 'react';
import BookModal from './BookModal';

const BookSingleCard = ({ book }) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className='border-2 border-gray-500 rounded-lg px-4 py-2 m-4 relative hover:shadow-xl'>
      <h2 className='absolute top-1 right-2 px-4 py-1 bg-red-300 rounded-lg'>
        {book.publishYear}
      </h2>
      <h4 className='my-2 text-gray-500 text-sm break-all'>{book._id}</h4>

      <div className='flex items-center gap-x-2'>
        <PiBookOpenTextLight className='text-red-300 text-2xl' />
        <h2 className='font-semibold'>{book.title}</h2>
      </div>

      <div className='flex items-center gap-x-2'>
        <BiUserCircle className='text-red-300 text-2xl' />
        <h2 className=''>{book.author}</h2>
      </div>

      <div className='mt-2 text-sm text-gray-600'>
        <p><span className='font-medium'>Giá:</span> ${book.price}</p>
        <p><span className='font-medium'>Đã bán:</span> {book.soldQuantity}</p>
        <p><span className='font-medium'>Còn lại:</span> {book.remainingQuantity}</p>
        <p><span className='font-medium'>Mã hạng mục:</span> {book.categoryCode}</p>
        <p><span className='font-medium'>Mô tả:</span> {book.description}</p>
      </div>
      <div className='my-4'>
          <span className='text-xl mr-4 text-gray-500'>Image</span>
          <img src={`http://localhost:5555${book.imageURL}`} alt={book.title} className="w-100 h-auto" />
      </div>    

      <div className='flex justify-between items-center gap-x-2 mt-4 p-4'>
        <BiShow
          className='text-3xl text-blue-800 hover:text-black cursor-pointer'
          onClick={() => setShowModal(true)}
        />
        <Link to={`/admin/books/details/${book._id}`}>
          <BsInfoCircle className='text-2xl text-green-800 hover:text-black' />
        </Link>
        <Link to={`/admin/books/edit/${book._id}`}>
          <AiOutlineEdit className='text-2xl text-yellow-600 hover:text-black' />
        </Link>
        <Link to={`/admin/books/delete/${book._id}`}>
          <MdOutlineDelete className='text-2xl text-red-600 hover:text-black' />
        </Link>
      </div>

      {showModal && (
        <BookModal book={book} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
};

export default BookSingleCard;
