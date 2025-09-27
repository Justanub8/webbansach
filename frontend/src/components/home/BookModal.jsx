import { AiOutlineClose } from 'react-icons/ai';
import { PiBookOpenTextLight } from 'react-icons/pi';
import { BiUserCircle } from 'react-icons/bi';

const BookModal = ({ book, onClose }) => {
  return (
    <div
      className='fixed bg-black bg-opacity-60 top-0 left-0 right-0 bottom-0 z-50 flex justify-center items-center'
      onClick={onClose}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className='w-[600px] max-w-full h-[auto] bg-white rounded-xl p-6 flex flex-col relative overflow-y-auto max-h-[90vh]'
      >
        <AiOutlineClose
          className='absolute right-6 top-6 text-3xl text-red-600 cursor-pointer'
          onClick={onClose}
        />
        <h2 className='w-fit px-4 py-1 bg-red-300 rounded-lg mb-2'>
          {book.publishYear}
        </h2>
        <h4 className='mb-2 text-gray-500'>ID: {book._id}</h4>

        <div className='flex items-center gap-x-2 mb-2'>
          <PiBookOpenTextLight className='text-red-300 text-2xl' />
          <h2 className='text-lg font-semibold'>{book.title}</h2>
        </div>

        <div className='flex items-center gap-x-2 mb-2'>
          <BiUserCircle className='text-red-300 text-2xl' />
          <h2 className='text-lg'>{book.author}</h2>
        </div>

        <div className='grid grid-cols-2 gap-4 text-sm mt-4'>
          <p><strong>Price:</strong> ${book.price}</p>
          <p><strong>Sold Quantity:</strong> {book.soldQuantity}</p>
          <p><strong>Remaining:</strong> {book.remainingQuantity}</p>
          <p><strong>Category:</strong> {book.categoryCode}</p>
        </div>
        <div className='my-4'>
          <span className='text-xl mr-4 text-gray-500'>Image</span>
          <img src={`http://localhost:5555${book.imageURL}`} alt={book.title} className="w-100 h-auto " />
        </div>   
        <div className='mt-4'>
          <h3 className='font-semibold mb-1'>Description:</h3>
          <p className='text-gray-700'>{book.description}</p>
        </div>
      </div>
    </div>
  );
};

export default BookModal;
