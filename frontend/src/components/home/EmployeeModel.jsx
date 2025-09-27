import { AiOutlineClose } from 'react-icons/ai';
import { BiUserCircle } from 'react-icons/bi';

const EmployeeModel = ({ employee, onClose }) => {
  return (
    <div
      className='fixed bg-black bg-opacity-60 top-0 left-0 right-0 bottom-0 z-50 flex justify-center items-center'
      onClick={onClose}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className='w-[600px] max-w-full h-[400px] bg-white rounded-xl p-4 flex flex-col relative'
      >
        <AiOutlineClose
          className='absolute right-6 top-6 text-3xl text-red-600 cursor-pointer'
          onClick={onClose}
        />
        <h2 className='w-fit px-4 py-1 bg-blue-300 rounded-lg'>
          Họ tên: {employee.fullName}
        </h2>
        <h4 className='my-2 text-gray-500'>ID: {employee._id}</h4>

        <div className='flex justify-start items-center gap-x-2'>
          <BiUserCircle className='text-blue-500 text-2xl' />
          <h2 className='my-1'>Tuổi: {employee.age}</h2>
        </div>

        <div className='flex justify-start items-center gap-x-2'>
          <BiUserCircle className='text-blue-500 text-2xl' />
          <h2 className='my-1'>Vị trí: {employee.position}</h2>
        </div>

        <div className='flex justify-start items-center gap-x-2'>
          <BiUserCircle className='text-blue-500 text-2xl' />
          <h2 className='my-1'>Email: {employee.email}</h2>
        </div>

        <div className='flex justify-start items-center gap-x-2'>
          <BiUserCircle className='text-blue-500 text-2xl' />
          <h2 className='my-1'>SĐT: {employee.phoneNumber}</h2>
        </div>
      </div>
    </div>
  );
};

export default EmployeeModel;
