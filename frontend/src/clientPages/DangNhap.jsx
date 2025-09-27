import React, { useState } from 'react';
import { DauTrang, CuoiTrang } from './headerAndFooter';
import bannerImg from './image_clients/img/banner.jpg';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const DangNhap = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        'http://localhost:5000/login',
        { username, password },
        { withCredentials: true }          
      );

      localStorage.setItem('username', response.data.username);

      alert('Đăng nhập thành công!');
      navigate('/');
    } catch (err) {
      alert('Sai tài khoản hoặc mật khẩu!');
      console.error(err);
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
                <form onSubmit={handleLogin}>
                  <div className="mb-4">
                    <input
                      type="text"
                      placeholder="Nhập tên đăng nhập *"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                      className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div className="mb-4">
                    <input
                      type="password"
                      placeholder="Nhập mật khẩu *"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div className="mb-4">
                    <button
                      type="submit"
                      className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 transition"
                    >
                      Đăng nhập
                    </button>
                  </div>
                </form>
                <p className="text-sm text-center">
                  <a href="/dummy" className="text-green-700 hover:underline">
                    Quên mật khẩu?
                  </a>
                </p>

                <div className="flex justify-between gap-4 mt-4">
                  <button className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
                    Facebook
                  </button>
                  <button className="flex-1 bg-red-600 text-white py-2 rounded hover:bg-red-700 transition">
                    Google
                  </button>
                </div>
              </div>

              <div className="border-l border-gray-300" />

  
              <div className="w-1/2 px-8">
                <h3 className="text-2xl font-bold mb-4">Đăng ký thành viên mới</h3>
                <form>
                  <div className="mb-4">
                    <input
                      type="text"
                      placeholder="Nhập họ *"
                      required
                      className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div className="mb-4">
                    <input
                      type="text"
                      placeholder="Nhập tên *"
                      required
                      className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div className="mb-4">
                    <input
                      type="email"
                      placeholder="Nhập email *"
                      required
                      className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div className="mb-4">
                    <input
                      type="password"
                      placeholder="Nhập mật khẩu *"
                      required
                      className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div className="mb-6">
                    <input
                      type="password"
                      placeholder="Nhập lại mật khẩu *"
                      required
                      className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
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

export default DangNhap;
