import { Link } from 'react-router-dom';
import { BiUserCircle, BiShow } from 'react-icons/bi';
import { AiOutlineEdit } from 'react-icons/ai';
import { BsInfoCircle } from 'react-icons/bs';
import { MdOutlineDelete } from 'react-icons/md';
import { useState } from 'react';
import EmployeeModel from './EmployeeModel';

const EmployeeSingleCard = ({ employee }) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className='border-2 border-gray-500 rounded-lg px-4 py-2 m-4 relative hover:shadow-xl'>
      <h2 className='absolute top-1 right-2 px-4 py-1 bg-blue-300 rounded-lg'>
        {employee.fullName}
      </h2>
      <br/>
      <div className='flex justify-start items-center gap-x-2'>
        <BiUserCircle className='text-blue-300 text-2xl' />
        <h2 className='my-1'>{employee.position}</h2>
      </div>
      <div className='flex justify-start items-center gap-x-2'>
        <BiUserCircle className='text-blue-300 text-2xl' />
        <h2 className='my-1'>{employee.email}</h2>
      </div>
      <div className='flex justify-start items-center gap-x-2'>
        <BiUserCircle className='text-blue-300 text-2xl' />
        <h2 className='my-1'>{employee.phoneNumber}</h2>
      </div>
      <div className='flex justify-between items-center gap-x-2 mt-4 p-4'>
        <BiShow
          className='text-3xl text-blue-800 hover:text-black cursor-pointer'
          onClick={() => setShowModal(true)}
        />
        <Link to={`/admin/employees/details/${employee._id}`}>
          <BsInfoCircle className='text-2xl text-green-800 hover:text-black' />
        </Link>
        <Link to={`/admin/employees/edit/${employee._id}`}>
          <AiOutlineEdit className='text-2xl text-yellow-600 hover:text-black' />
        </Link>
        <Link to={`/admin/employees/delete/${employee._id}`}>
          <MdOutlineDelete className='text-2xl text-red-600 hover:text-black' />
        </Link>
      </div>
      {showModal && (
        <EmployeeModel employee={employee} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
};

export default EmployeeSingleCard;
