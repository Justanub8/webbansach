import React from 'react';
import { Link } from 'react-router-dom';
import { DauTrang, CuoiTrang } from './headerAndFooter';
import screenshot1 from './image_clients/image_TuyenDung/Screenshot 2025-05-08 214728.png';
import screenshot2 from './image_clients/image_TuyenDung/Screenshot 2025-05-08 214737.png';
import screenshot3 from './image_clients/image_TuyenDung/Screenshot 2025-05-08 214744.png';
import screenshot4 from './image_clients/image_TuyenDung/Screenshot 2025-05-08 214750.png';
import screenshot5 from './image_clients/image_TuyenDung/Screenshot 2025-05-08 214757.png';
import screenshot6 from './image_clients/image_TuyenDung/Screenshot 2025-05-08 214813.png';

const TuyenDung = () => (
  <div className="font-inter">
    <DauTrang />
    <main className="bg-gray-200 py-8">
      <div className="container mx-auto px-6">
        <div className="flex items-center mb-6">
          <a href="/"><h3 className="mr-2">Trang chủ</h3></a>
          <span className="text-gray-500">Blog - Tất cả bài viết</span>
        </div>
        <div className="flex gap-6">
          <section className="flex-3">
            <div className="grid grid-cols-3 gap-8">
              {[
                { img: screenshot1, title: 'OGBOOK TUYỂN DỤNG', desc: 'OGBOOK TUYỂN DỤNG Với tôn chỉ “Ươm mầm tri thức”, OGBook không...', comments: 0, date: '21/04/2025' },
                { img: screenshot2, title: 'TUYỂN DỤNG NHÂN VIÊN TRUYỀN THÔNG', desc: 'Do nhu cầu mở rộng quy mô sản xuất, OGBook cần tuyển thêm...', comments: 0, date: '16/09/2025' },
                { img: screenshot3, title: 'TUYỂN DỤNG CTV THIẾT KẾ BÌA SÁCH', desc: 'Do nhu cầu mở rộng quy mô sản xuất, OGBook cần tuyển thêm...', comments: 0, date: '21/10/2025' },
                { img: screenshot4, title: 'TUYỂN CỘNG TÁC VIÊN', desc: 'Do nhu cầu mở rộng quy mô sản xuất, OGBook cần tuyển thêm...', comments: 0, date: '20/12/2025' },
                { img: screenshot5, title: 'TUYỂN NHÂN VIÊN TRUYỀN THÔNG - PR', desc: 'Có lịch sử 10 năm gắn bó với làng xuất bản sách, OGBook...', comments: 0, date: '04/08/2025' },
                { img: screenshot6, title: 'TIN TUYỂN DỤNG THÁNG 6 - OGBOOK', desc: 'Có lịch sử 10 năm gắn bó với làng xuất bản sách, OGBook...', comments: 0, date: '04/11/2025' },
              ].map((post, i) => (
                <div key={i} className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
                  <img src={post.img} alt={post.title} className="w-full h-48 object-cover mb-4 transition-transform hover:scale-105" />
                  <h4 className="text-lg font-bold mb-2">{post.title}</h4>
                  <hr className="mb-2" />
                  <p className="text-sm mb-4">{post.desc}</p>
                  <ul className="flex text-sm text-gray-600 space-x-4">
                    <li className="flex items-center">
                      <i className="fas fa-comment-dots mr-1"></i>
                      {post.comments} bình luận
                    </li>
                    <li className="flex items-center">
                      <i className="fa fa-calendar mr-1"></i>
                      {post.date}
                    </li>
                  </ul>
                </div>
              ))}
            </div>
          </section>
          
        </div>
      </div>
    </main>
    <CuoiTrang />
  </div>
);

export default TuyenDung;
