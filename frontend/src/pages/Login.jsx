import React, { useState } from 'react';
import { DauTrang, CuoiTrang } from '../clientPages/headerAndFooter';
import bannerImg from '../clientPages/image_clients/img/banner.jpg';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();

  // Đăng nhập
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');

  // Đăng ký
  const [registerData, setRegisterData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [registerError, setRegisterError] = useState('');
  const [registerSuccess, setRegisterSuccess] = useState('');

  // Xử lý đăng nhập
  const handleLoginChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
    setLoginError('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5555/login', loginData);
      const { token, role } = response.data;

      localStorage.setItem('token', token);
      localStorage.setItem('role', role);
      alert('Đăng nhập thành công!');

      if (role === 'admin') navigate('/admin');
      else if (role === 'client') navigate('/');
      else setLoginError('Không xác định được vai trò người dùng!');
    } catch (err) {
      setLoginError(err.response?.data?.message || 'Lỗi máy chủ');
    }
  };

  const handleRegisterChange = (e) => {
    setRegisterData({ ...registerData, [e.target.name]: e.target.value });
    setRegisterError('');
    setRegisterSuccess('');
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (registerData.password !== registerData.confirmPassword) {
      setRegisterError('Mật khẩu không khớp');
      return;
    }

    try {
      const res = await axios.post('http://localhost:5555/accounts/register', {
        username: registerData.username,
        email: registerData.email,
        password: registerData.password,
      });
      setRegisterSuccess(res.data.message || 'Đăng ký thành công!');
      setRegisterData({ username: '', email: '', password: '', confirmPassword: '' });

      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      setRegisterError(err.response?.data?.message || 'Đăng ký thất bại');
    }
  };

  return (
    <div className="font-inter">
      <DauTrang />

      <div>
        <img
          src={bannerImg}
          alt="Banner"
          className="w-full object-cover max-h-[700px]"
        />
      </div>
      <main className="bg-gray-200 py-8">
        <div className="container mx-auto px-6">
          <div className="bg-white rounded-lg shadow p-16 max-w-4xl mx-auto">
            <div className="text-center mb-6">
              <p className="text-lg">HOẶC</p>
            </div>

            <div className="flex items-start gap-16">
              <div className="w-1/2 px-8">
                <h3 className="text-2xl font-bold mb-4">Đăng nhập</h3>
                {loginError && (
                  <p className="text-red-500 mb-2 text-sm text-center">{loginError}</p>
                )}
                <form onSubmit={handleLogin}>
                  <div className="mb-4">
                    <input
                      type="text"
                      name="username"
                      placeholder="Nhập tên người dùng *"
                      required
                      value={loginData.username}
                      onChange={handleLoginChange}
                      className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div className="mb-4">
                    <input
                      type="password"
                      name="password"
                      placeholder="Nhập mật khẩu *"
                      required
                      value={loginData.password}
                      onChange={handleLoginChange}
                      className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 transition"
                  >
                    Đăng nhập
                  </button>
                </form>
              </div>

              <div className="border-l border-gray-300 h-full" />

              <div className="w-1/2 px-8">
                <h3 className="text-2xl font-bold mb-4">Đăng ký thành viên mới</h3>

                {registerError && (
                  <p className="text-red-500 mb-2 text-sm text-center">{registerError}</p>
                )}
                {registerSuccess && (
                  <p className="text-green-600 mb-2 text-sm text-center">
                    {registerSuccess}
                  </p>
                )}

                <form onSubmit={handleRegister}>
                  <div className="mb-4">
                    <input
                      type="text"
                      name="username"
                      placeholder="Nhập tên người dùng *"
                      required
                      value={registerData.username}
                      onChange={handleRegisterChange}
                      className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div className="mb-4">
                    <input
                      type="email"
                      name="email"
                      placeholder="Nhập email *"
                      required
                      value={registerData.email}
                      onChange={handleRegisterChange}
                      className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div className="mb-4">
                    <input
                      type="password"
                      name="password"
                      placeholder="Nhập mật khẩu *"
                      required
                      value={registerData.password}
                      onChange={handleRegisterChange}
                      className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div className="mb-6">
                    <input
                      type="password"
                      name="confirmPassword"
                      placeholder="Nhập lại mật khẩu *"
                      required
                      value={registerData.confirmPassword}
                      onChange={handleRegisterChange}
                      className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-green-700 text-white py-2 rounded hover:bg-green-800 transition"
                  >
                    Đăng ký
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>

      <CuoiTrang />
    </div>
  );
};

export default Login;
