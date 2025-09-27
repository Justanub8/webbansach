import React from 'react';
import { Link } from 'react-router-dom';
import { DauTrang, CuoiTrang } from './headerAndFooter';
import bannerImg from './image_clients/img/banner.jpg';
import ogbookLogo from './image_clients/img/OGBOOK.png';
import locationIcon from './image_clients/img/locationIcon.png';
import taxIcon from './image_clients/img/taxIcon.png';
import bankIcon from './image_clients/img/bankIcon.png';
import phoneIcon from './image_clients/img/phone.png';
import blackMailIcon from './image_clients/img/blackMailIcon.png';
import personIcon from './image_clients/img/personIcon.png';

const LienHe = () => (
  <div className="font-inter">
    <DauTrang />

    <div>
      <img src={bannerImg} alt="Banner" className="w-full object-cover max-h-[700px]" />
    </div>
    <main className="bg-gray-200 py-8">
      <div className="container mx-auto px-6">
        <div className="flex items-center mb-4 text-base">
          <h3 className="mr-2">Trang chủ</h3>
          <p className="text-gray-500">/ Liên hệ</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow space-y-6">
          <div className="text-center">
            <p className="text-2xl font-bold mb-4">Liên hệ</p>
            <img src={ogbookLogo} alt="OG Book" className="mx-auto w-1/3 mb-6" />
          </div>
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Công ty TNHH Nhóm 5 IT333 OG Book - Sách & Văn hóa</h2>
            <p><span className="font-semibold">Tên giao dịch Quốc tế:</span> OG Book Trading and Culture Services Co., Ltd.</p>
            <p><span className="font-semibold">Tên viết tắt:</span> OG Book Co., Ltd.</p>
          </div>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <img src={locationIcon} alt="Location" className="w-6" />
              <p>OG BOOK 1 - Số 120 Đường Cầu Giấy, Phường Quan Hoa, Quận Cầu Giấy, Hà Nội.</p>
            </div>
            <div className="flex items-start space-x-3">
              <img src={locationIcon} alt="Location" className="w-6" />
              <p>OG BOOK 2 - Số 45 Đặng Tiến Đông, Phường Trung Liệt, Quận Đống Đa, Hà Nội.</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <img src={taxIcon} alt="Tax" className="w-6" />
            <p className="font-medium">Mã Số Thuế: 0111222233334</p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center space-x-3">
              <img src={bankIcon} alt="Bank" className="w-6" />
              <p className="font-medium">Số tài khoản:</p>
            </div>
            <div className="ml-9 space-y-1 text-sm">
              <p>- Số: 6666677777 - Ngân hàng MB Bank - OG BOOK 1</p>
              <p>- Số: 1111122222333 - Ngân hàng Vietcombank - OG BOOK 2</p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center space-x-3">
              <img src={phoneIcon} alt="Phone" className="w-6" />
              <p className="font-medium">Số điện thoại liên hệ CSKH:</p>
            </div>
            <div className="ml-9 space-y-1 text-sm">
              <p>- Hotline 1: 0123.456.789</p>
              <p>- Hotline 2: 0987.654.321</p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center space-x-3">
              <img src={blackMailIcon} alt="Email" className="w-6" />
              <p className="font-medium">Email liên hệ:</p>
            </div>
            <div className="ml-9 space-y-1 text-sm">
              <p>- Email CHUYÊN DỤNG: OGBook@gmail.com</p>
              <p>- Email CSKH: cskhOGBook@gmail.com</p>
              <p>- Email LIÊN HỆ QUẢNG CÁO: OGBookAdverise@gmail.com</p>
              <p>- Email LIÊN HỆ HỖ TRỢ: supportOGBook@gmail.com</p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center space-x-3">
              <img src={personIcon} alt="Person" className="w-6" />
              <p className="font-medium">Phụ trách kinh doanh:</p>
            </div>
            <div className="ml-9 space-y-1 text-sm">
              <p>- Phụ trách 1: Nghiêm Đức Anh</p>
              <p>- Phụ trách 2: Nguyễn Bảo Tuấn</p>
              <p>- Phụ trách 3: Trần Linh Chi</p>
              <p>- Phụ trách 4: Lê Thị Nhi</p>
            </div>
          </div>
        </div>
      </div>
    </main>
    <CuoiTrang />
  </div>
);

export default LienHe;
