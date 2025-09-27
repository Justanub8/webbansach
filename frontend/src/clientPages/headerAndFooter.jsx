import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ogbookLogo from './image_clients/img/OGBOOK.png';
import cartIcon from './image_clients/img/cart.png';
import accountIcon from './image_clients/img/account.png';
import timerIcon from './image_clients/img/timerSignIcon.png';
import truckIcon from './image_clients/img/truck.png';
import moneyIcon from './image_clients/img/money.png';
import smileFaceIcon from './image_clients/img/smileFace.png';
import phoneIcon from './image_clients/img/phone.png';
import ogbookWhite from './image_clients/img/OGBOOKWHITE.png';
import phoneWhiteIcon from './image_clients/img/phoneWhite.png';
import whiteMailIcon from './image_clients/img/whiteMailIcon.png';

export const DauTrang = () => {
  const [username, setUsername] = useState('');

  useEffect(() => {
  fetch('http://localhost:5000/login/me', {
    method: 'GET',
    credentials: 'include', 
  })
  .then(res => {
    if (!res.ok) throw new Error();
    return res.json();
  })
  .then(data => setUsername(data.username))
  .catch(() => setUsername(null));
}, []);


  return (
    <header>

      <div className="flex items-center justify-between py-4 px-6 container mx-auto">
        <Link to="/" className="w-1/5">
          <img src={ogbookLogo} alt="OG Book" className="w-2/5" />
        </Link>
        <div className="flex-1 flex justify-center px-32">
          <input
            type="text"
            placeholder="Tìm kiếm..."
            className="w-2/3 border border-gray-300 py-2 px-4 focus:outline-none"
          />
          <button className="bg-green-500 text-white py-2 px-4 ml-2 hover:bg-green-600 transition">
            Tìm kiếm
          </button>
        </div>
        <Link
          to="/client/tra_cuu_don_hang"
          className="flex items-center p-2 hover:scale-110 transition-transform"
        >
          <img
            src="https://theme.hstatic.net/1000237375/1000756917/14/phone.png?v=1740"
            alt="Tra cứu đơn hàng"
            className="w-8 mr-1"
          />
          <span>Tra cứu đơn hàng</span>
        </Link>
        <Link to="/dummy" className="flex items-center p-2">
          <img src={cartIcon} alt="Giỏ hàng" className="w-8 mr-1" />
          <span>Giỏ hàng</span>
        </Link>
        <Link
          to={username ? '/client/profile' : '/login'}
          className="flex items-center p-2 hover:scale-110 transition-transform cursor-pointer"
        >
          <img src={accountIcon} alt="Tài khoản" className="w-8 mr-1" />
          <span>{username || 'Tài khoản'}</span>  
        </Link>
      </div>


      <div className="bg-gray-200 py-2">
        <div className="flex items-center justify-between container mx-auto px-6 flex-wrap">
          <Link
            to="/"
            className="flex items-center p-2 hover:scale-110 transition-transform"
          >
            <img src={timerIcon} alt="Danh mục sách" className="w-5 mr-2" />
            <span>DANH MỤC SÁCH</span>
          </Link>
          <div className="p-2">Sản phẩm đã xem</div>
          <div className="flex items-center p-2">
            <img
              src="//theme.hstatic.net/1000237375/1000756917/14/item_image_chinhsach_1.png?v=1740"
              alt=""
              className="w-8 mr-2"
            />
            <span>Ship COD Trên Toàn Quốc</span>
          </div>
          <div className="flex items-center p-2">
            <img
              src="//theme.hstatic.net/1000237375/1000756917/14/item_image_chinhsach_2.png?v=1740"
              alt=""
              className="w-8 mr-2"
            />
            <span>Free Ship Đơn Hàng Trên 300k</span>
          </div>
          <div className="flex items-center p-2">
            <img
              src="//theme.hstatic.net/1000237375/1000756917/14/item_image_chinhsach_3.png?v=1740"
              alt=""
              className="w-8 mr-2"
            />
            <span>0123 456 789/0987 654 321</span>
          </div>
        </div>
      </div>
    </header>
  );
};


export const CuoiTrang = () => (
  <>
    <footer className="bg-white border-t py-6">
      <div className="container mx-auto flex items-center justify-between flex-wrap px-6">
        {[
          { icon: truckIcon, title: 'MIỄN PHÍ VẬN CHUYỂN', desc: 'Cho đơn hàng trên 300.000 VNĐ', imgClass: 'w-10' },
          { icon: moneyIcon, title: 'SHIP COD TOÀN QUỐC', desc: 'Thanh Toán khi nhận sách', imgClass: 'w-14' },
          { icon: smileFaceIcon, title: 'MIỄN PHÍ ĐỐI TÁC TRẢ HÀNG', desc: 'Trong vòng 10 ngày', imgClass: 'w-10' },
          { icon: phoneIcon, title: 'HOTLINE', desc: '0123456789 - 0987654321', imgClass: 'w-14' },
        ].map(item => (
          <div key={item.title} className="flex items-center p-2 min-w-[200px]">
            <img src={item.icon} alt={item.title} className={`${item.imgClass} mr-3`} />
            <div>
              <h3 className="text-md font-semibold uppercase text-[#007B3A]">{item.title}</h3>
              <p className="text-sm text-gray-700">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </footer>

    <footer className="bg-[#054927]">
      <div className="container mx-auto flex justify-between flex-wrap gap-6 px-6 py-6">
        <div className="text-white min-w-[200px] max-w-[300px]">
          <img src={ogbookWhite} alt="OG Book White" className="w-[120px] mb-2" />
          <p className="font-bold pb-4">Công ty TNHH Nhóm 5 IT333 OG Book - Sách & Văn hóa</p>
          <p className="pb-4">Mã Số Thuế: 0111222233334</p>
          <h3 className="font-bold text-lg">Cơ Sở 1</h3>
          <p className="pb-4">Số 120 Đường Cầu Giấy, Phường Quan Hoa, Quận Cầu Giấy, Hà Nội.</p>
          <h3 className="font-bold text-lg">Cơ Sở 2</h3>
          <p className="pb-4">Số 45 Đặng Tiến Đông, Phường Trung Liệt, Quận Đống Đa, Hà Nội.</p>
          <div className="flex items-center mt-3">
            <img src={phoneWhiteIcon} alt="Phone" className="w-5 mr-2" />
            <p>0123456789 - 0987654321</p>
          </div>
          <div className="flex items-center mt-2">
            <img src={whiteMailIcon} alt="Mail" className="w-5 mr-2" />
            <p>cskhOGBook@gmail.com</p>
          </div>
        </div>
        {[
          { title: 'Tin tức', links: [
              { href: '/client/gioi_thieu', label: 'Giới thiệu' },
              { href: '/client/diem_sach', label: 'Điểm sách' },
              { href: '/client/tuyen_dung', label: 'Tuyển dụng' },
              { href: '/client/su_kien', label: 'Sự kiện' },
            ] },
          { title: 'Hỗ trợ khách hàng', links: [
              { href: '/dummy', label: 'Điều khoản sử dụng' },
              { href: '/dummy', label: 'Phương thức thanh toán' },
              { href: '/dummy', label: 'Phương thức giao hàng' },
              { href: '/dummy', label: 'Chính sách đổi trả' },
              { href: '/dummy', label: 'Bảo mật thông tin' },
            ] },
          { title: 'Thông tin', links: [
              { href: '/login', label: 'Đăng nhập' },
              { href: '/login', label: 'Đăng ký' },
              { href: '/client/tra_cuu_don_hang', label: 'Tra cứu đơn hàng' },
              { href: '/client/lien_he', label: 'Liên hệ' },
            ] },
        ].map(section => (
          <div key={section.title} className="text-white min-w-[200px]">
            <h3 className="text-lg font-bold mb-3 border-b border-dotted border-white pb-1">{section.title}</h3>
            <ul className="space-y-2">
              {section.links.map(link => (
                <li key={link.href}>
                  <Link to={link.href} className="hover:text-green-300">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>


    <footer className="bg-[#086f39] py-4 text-center text-white">
      <p>© Bản quyền thuộc về Nhóm 5 - IT333</p>
    </footer>
  </>
);
