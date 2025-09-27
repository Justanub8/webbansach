import { useNavigate } from 'react-router-dom';
import { FaUserPlus } from 'react-icons/fa';

const RegisterButton = () => {
  const navigate = useNavigate();

  const handleRegister = () => {
    navigate('/register'); 
  };

  return (
    <div className='flex'>
      <button
        onClick={handleRegister}
        className='bg-green-600 text-white px-4 py-1 rounded-lg w-fit flex items-center gap-2'
      >
        <FaUserPlus className='text-xl' />
        <span>Đăng ký</span>
      </button>
    </div>
  );
};

export default RegisterButton;
