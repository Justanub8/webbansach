import React from 'react';
import { DauTrang, CuoiTrang } from './headerAndFooter';
import { Link } from 'react-router-dom';

import screenshot1 from './image_clients/image_ĐiêmSach/Screenshot 2025-05-08 155421.png';
import screenshot2 from './image_clients/image_ĐiêmSach/Screenshot 2025-05-08 155431.png';
import screenshot3 from './image_clients/image_ĐiêmSach/Screenshot 2025-05-08 155440.png';
import screenshot4 from './image_clients/image_ĐiêmSach/Screenshot 2025-05-08 155451.png';
import screenshot5 from './image_clients/image_ĐiêmSach/Screenshot 2025-05-08 155458.png';
import screenshot6 from './image_clients/image_ĐiêmSach/Screenshot 2025-05-08 155513.png';
import screenshot7 from './image_clients/image_ĐiêmSach/Screenshot 2025-05-08 155521.png';
import screenshot8 from './image_clients/image_ĐiêmSach/Screenshot 2025-05-08 155531.png';

const posts = [
  { img: screenshot1, title: 'TẠI SAO KHUYÊN BẠN MỘT ĐẰNG, BẠN LẠI LÀM MỘT NẺO?', desc: 'Chắc hẳn bạn đã từng gặp phải tình huống tréo ngoe...', comments: 0, date: '10/04/2025' },
  { img: screenshot2, title: 'TẠI SAO CHÚNG TA KHÔNG NÓI THẲNG ĐIỀU MÌNH', desc: 'Đã bao giờ bạn cảm thấy bối rối trước câu...', comments: 0, date: '05/05/2025' },
  { img: screenshot3, title: 'TIẾN LÊN HAY LÙI, THẬT LÀ KHÓ NGHĨ!', desc: '"Giờ tiến lên hay lùi? Viết thêm hay chùi?..."', comments: 0, date: '13/03/2025' },
  { img: screenshot4, title: 'BIẾT LÀ ĐƯỜNG GẬP GHỀNH, NHƯNG TA VẪN CHỌN BƯỚC ĐI!', desc: 'Cuộc đời là tập hợp đường khó khăn...', comments: 0, date: '27/12/2025' },
  { img: screenshot5, title: 'CÁI GỌI LÀ "HY SINH" ĐÔI KHI LÀ NGỤY TẠO CHO SỰ ÍCH KỶ!', desc: 'Có phải không hy sinh vì người khác...', comments: 0, date: '04/08/2025' },
  { img: screenshot6, title: 'BÀI HỌC DÀNH CHO KẺ "HIẾU THẮNG" TRONG TÌNH YÊU', desc: 'Bạn có phải người hơn thua trong tình yêu...', comments: 0, date: '04/11/2025' },
  { img: screenshot7, title: 'LỜI NHẮN DÀNH TẶNG NHỮNG AI ĐÃ QUEN KÌM NÉN CẢM', desc: 'Kìm nén cảm xúc có phải là thói quen...', comments: 0, date: '02/05/2025' },
  { img: screenshot8, title: 'THÔNG BÁO LỊCH NGHỈ TẾT NGUYÊN ĐÁN 2023', desc: 'Để đáp ứng nhu cầu vận chuyển...', comments: 0, date: '19/01/2023' }
];

const DiemSach = () => (
  <div className="font-inter">
    <DauTrang />
    <main className="bg-gray-100 py-8">
      <div className="container mx-auto px-6">

        <div className="flex items-center mb-6 text-sm text-gray-700">
          <a href="/" className="hover:underline">Trang chủ</a>
          <span className="mx-2">/</span>
          <span className="text-gray-500">Blog - Tất cả bài viết</span>
        </div>
        <div className="flex flex-wrap lg:flex-nowrap gap-6">
          
          <section className="flex-[3]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post, i) => (
                <div key={i} className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
                  <img src={post.img} alt={post.title} className="w-full h-48 object-cover mb-4 hover:scale-105 transition-transform" />
                  <h4 className="text-lg font-bold mb-2">{post.title}</h4>
                  <hr className="mb-2" />
                  <p className="text-sm mb-4 text-gray-600">{post.desc}</p>
                  <ul className="flex text-sm text-gray-500 space-x-4">
                    <li className="flex items-center"><i className="fas fa-comment-dots mr-1"></i>{post.comments} bình luận</li>
                    <li className="flex items-center"><i className="fa fa-calendar mr-1"></i>{post.date}</li>
                  </ul>
                </div>
              ))}
            </div>
          </section>
          
        </div>

        <div className="flex justify-center gap-2 py-6">
          {['1','2','3','...','21'].map((p, idx) => (
            <a key={idx} href="#" className={`px-3 py-1 border rounded ${p==='1'? 'bg-green-600 text-white border-green-600':'text-gray-700 hover:bg-gray-200'}`}>
              {p}
            </a>
          ))}
          <a href="#" className="px-4 py-1 border rounded text-gray-700 hover:bg-gray-200">Sau</a>
        </div>
      </div>
    </main>
    <CuoiTrang />
  </div>
);

export default DiemSach;
