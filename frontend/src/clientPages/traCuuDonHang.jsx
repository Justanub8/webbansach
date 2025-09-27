import React from 'react';
import { Link } from 'react-router-dom';
import { DauTrang, CuoiTrang } from './headerAndFooter';
import bannerImg from './image_clients/img/banner.jpg';

const TraCuuDonHang = () => (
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
        <div className="flex items-center mb-4">
          <a href="/"><h3 className="mr-2">Trang chủ</h3></a>
          <p className="text-gray-500 ml-2">/ Tra cứu đơn hàng</p>
        </div>
        <div className="bg-white p-8 rounded-lg shadow max-w-md mx-auto">
          <h2 className="text-2xl font-bold mb-6 text-center">Tra cứu đơn hàng</h2>
          <form>
            <div className="flex justify-center mb-4 space-x-8">
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="searchMethod"
                  value="phone"
                  defaultChecked
                  className="mr-2"
                />
                Số điện thoại
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="searchMethod"
                  value="email"
                  className="mr-2"
                />
                Email
              </label>
            </div>
            <div className="mb-6">
              <input
                type="text"
                placeholder="Nhập số điện thoại hoặc email"
                required
                className="w-full border border-gray-300 px-4 py-2 focus:outline-none"
              />
            </div>
            <div className="text-center">
              <button
                type="submit"
                className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600 transition"
              >
                Xem ngay
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
    <CuoiTrang />
  </div>
);

export default TraCuuDonHang;
