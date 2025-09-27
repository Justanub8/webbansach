import React from 'react';
import { Link } from 'react-router-dom';
import { MdLibraryBooks, MdManageAccounts, MdCategory, MdGroup } from 'react-icons/md';  // Thêm MdGroup cho nhân viên
import LogoutButton from '../components/LogoutButton';
import RegisterButton from '../components/RegisterButton';
import LoginButton from '../components/LoginButton';
import BackButton from '../components/BackButton';

const Home = () => {
  return (
    <div className='p-8 flex flex-col items-center justify-center min-h-screen bg-gray-100'>
      <div className="absolute top-4 left-4">
        <BackButton />
      </div>
      <h1 className='text-4xl font-bold mb-10'>Welcome to Bookstore Management</h1>
      <div className='grid grid-cols-1 md:grid-cols-4 gap-8'>
        <Link to='/admin/books' className='bg-white shadow-lg p-6 rounded-xl hover:bg-sky-100 transition-all flex flex-col items-center'>
          <MdLibraryBooks className='text-sky-700 text-6xl mb-4' />
          <h2 className='text-2xl font-semibold'>Manage Books</h2>
        </Link>
        <Link to='/admin/accounts' className='bg-white shadow-lg p-6 rounded-xl hover:bg-sky-100 transition-all flex flex-col items-center'>
          <MdManageAccounts className='text-sky-700 text-6xl mb-4' />
          <h2 className='text-2xl font-semibold'>Manage Accounts</h2>
        </Link>
        <Link to='/admin/categorys' className='bg-white shadow-lg p-6 rounded-xl hover:bg-sky-100 transition-all flex flex-col items-center'>
          <MdCategory className='text-sky-700 text-6xl mb-4' />
          <h2 className='text-2xl font-semibold'>Manage Categories</h2>
        </Link>
        <Link to='/admin/employees' className='bg-white shadow-lg p-6 rounded-xl hover:bg-sky-100 transition-all flex flex-col items-center'>
          <MdGroup className='text-sky-700 text-6xl mb-4' /> {/* Biểu tượng quản lý nhân viên */}
          <h2 className='text-2xl font-semibold'>Manage Employees</h2> {/* Tiêu đề cho mục quản lý nhân viên */}
        </Link>
      </div>
    </div>
  );
};

export default Home;
