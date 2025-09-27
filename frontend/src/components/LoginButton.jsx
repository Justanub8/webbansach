import { useNavigate } from 'react-router-dom';
import { FiLogIn } from 'react-icons/fi';

const LoginButton = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate('/login');
  };

  return (
    <div className="flex">
      <button
        onClick={handleLogin}
        className="bg-blue-600 text-white px-4 py-1 rounded-lg w-fit flex items-center gap-2"
      >
        <FiLogIn className="text-xl" />
        <span>Đăng nhập</span>
      </button>
    </div>
  );
};

export default LoginButton;
