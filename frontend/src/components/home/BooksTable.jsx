import { Link } from 'react-router-dom';
import { AiOutlineEdit } from 'react-icons/ai';
import { BsInfoCircle } from 'react-icons/bs';
import { MdOutlineDelete } from 'react-icons/md';

const BooksTable = ({ books }) => {
  return (
    <div className="overflow-x-auto">
      <table className='w-full border-separate border-spacing-2 text-sm'>
        <thead>
          <tr>
            <th className='border border-slate-600 rounded-md'>No</th>
            <th className='border border-slate-600 rounded-md'>Title</th>
            <th className='border border-slate-600 rounded-md max-md:hidden'>Author</th>
            <th className='border border-slate-600 rounded-md max-md:hidden'>Publish Year</th>
            <th className='border border-slate-600 rounded-md max-md:hidden'>Price</th>
            <th className='border border-slate-600 rounded-md max-md:hidden'>Sold</th>
            <th className='border border-slate-600 rounded-md max-md:hidden'>Remaining</th>
            <th className='border border-slate-600 rounded-md max-md:hidden'>Category</th>
            <th className='border border-slate-600 rounded-md'>Operations</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book, index) => (
            <tr key={book._id} className='h-10 text-center'>
              <td className='border border-slate-700 rounded-md'>{index + 1}</td>
              <td className='border border-slate-700 rounded-md'>{book.title}</td>
              <td className='border border-slate-700 rounded-md max-md:hidden'>{book.author}</td>
              <td className='border border-slate-700 rounded-md max-md:hidden'>{book.publishYear}</td>
              <td className='border border-slate-700 rounded-md max-md:hidden'>${book.price}</td>
              <td className='border border-slate-700 rounded-md max-md:hidden'>{book.soldQuantity}</td>
              <td className='border border-slate-700 rounded-md max-md:hidden'>{book.remainingQuantity}</td>
              <td className='border border-slate-700 rounded-md max-md:hidden'>{book.categoryCode}</td>
              <td className='border border-slate-700 rounded-md'>
                <div className='flex justify-center gap-x-3'>
                  <Link to={`/admin/books/details/${book._id}`}>
                    <BsInfoCircle className='text-2xl text-green-800' />
                  </Link>
                  <Link to={`/admin/books/edit/${book._id}`}>
                    <AiOutlineEdit className='text-2xl text-yellow-600' />
                  </Link>
                  <Link to={`/admin/books/delete/${book._id}`}>
                    <MdOutlineDelete className='text-2xl text-red-600' />
                  </Link>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BooksTable;
