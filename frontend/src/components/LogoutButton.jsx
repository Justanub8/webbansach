import { useNavigate } from 'react-router-dom';
import { FiLogOut } from 'react-icons/fi';

const LogoutButton = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('role');


    navigate('/login');
  };

  return (
    <div className='flex'>
      <button
        onClick={handleLogout}
        className='bg-red-600 text-white px-4 py-1 rounded-lg w-fit flex items-center gap-2'
      >
        <FiLogOut className='text-xl' />
        <span>Đăng xuất</span>
      </button>
    </div>
  );
};

export default LogoutButton;
