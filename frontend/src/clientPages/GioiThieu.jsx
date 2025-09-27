import { Link } from 'react-router-dom';
import React from 'react';
import { DauTrang,CuoiTrang } from './headerAndFooter';

const GioiThieu = () => (
    <div className='font-inter'>
            <DauTrang />
  <main className="bg-gray-200 py-8">
      <div className="container mx-auto px-6">
        <div className="flex items-center mb-4">
          <h3 className="text-base">Trang chủ</h3>
          <p className="text-gray-500 ml-2">/ Giới Thiệu</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="mb-4">
            <p className="text-2xl font-bold">Giới thiệu</p>
          </div>
          <div className="mb-4">
            <p className="text-xl font-semibold">Về OG Book</p>
          </div>
          <div className="space-y-4 mb-6 text-base leading-relaxed">
            <p>
              <span className="font-semibold">OG Book</span>, thành lập vào
              năm 2022, là một công ty chuyên cung cấp các ấn phẩm sách chất
              lượng cao phục vụ độc giả từ mọi lứa tuổi. Với sứ mệnh “Chắp
              cánh tri thức”, <span className="font-semibold">OG Book</span>{" "}
              hướng đến việc cung cấp những cuốn sách bổ ích, giúp nâng cao
              tinh thần học hỏi và phát triển bản thân.
            </p>
            <p>
              Được thành lập bởi một nhóm các chuyên gia trong ngành xuất bản,
              OG Book luôn nỗ lực tìm kiếm và xuất bản những tác phẩm hay từ
              các tác giả trong và ngoài nước. Công ty tập trung vào các dòng
              sách thiếu nhi, sách phát triển kỹ năng sống cho trẻ, sách văn
              học, cũng như các sách học thuật chuyên ngành, giúp đáp ứng nhu
              cầu đa dạng của độc giả.
            </p>
          </div>

          <div className="mb-2">
            <p className="font-semibold">Lịch sử hình thành và phát triển:</p>
          </div>
          <div className="space-y-4 mb-6 text-base leading-relaxed">
            <p>
              Mặc dù chỉ mới ra đời trong năm 2022, OG Book đã nhanh chóng
              chiếm được sự tin tưởng của độc giả, nhờ vào chất lượng nội
              dung và sự chọn lọc kỹ lưỡng trong các ấn phẩm. Đặc biệt, OG
              Book chú trọng phát triển dòng sách giáo dục, hỗ trợ cha mẹ và
              các thầy cô giáo trong việc giáo dục và nuôi dạy trẻ. Công ty
              cũng chú trọng phát triển các sách về kỹ năng sống, giáo dục
              kỹ năng mềm, đồng thời cung cấp các tài liệu hữu ích cho giới
              nghiên cứu và sinh viên.
            </p>
            <p>
              OG Book cũng rất chú trọng đến chất lượng hình thức của mỗi cuốn
              sách, với thiết kế đẹp mắt và dễ tiếp cận với người đọc. Các
              sản phẩm của OG Book không chỉ là những cuốn sách, mà còn là
              cầu nối giữa tri thức và người đọc.
            </p>
          </div>

          <div className="mb-2">
            <h2 className="text-xl font-semibold">Thông tin liên hệ:</h2>
          </div>
          <div className="space-y-1 mb-6 text-base">
            {Array(5)
              .fill(
                "Công ty TNHH Nhóm 5 IT333 OG Book - Sách & Văn hóa"
              )
              .map((line, i) => (
                <p key={i}>- {line}</p>
              ))}
          </div>

          <div className="mb-2">
            <p className="font-semibold">
              Địa chỉ của đơn vị thu thập và quản lý thông tin
            </p>
          </div>
          <div className="space-y-1 mb-6 text-base">
            <p>- Công ty TNHH OG Book.</p>
            <p>- Tên giao dịch quốc tế: OG Book - Books & Culture.</p>
            <p>- Tên viết tắt: OG Book</p>
            <p>
              - Địa chỉ: Số 120 Đường Cầu Giấy, Phường Quan Hoa, Quận Cầu
              Giấy, Hà Nội - Cơ sở 1.
            </p>
            <p>
              - Địa chỉ: Số 45 Đặng Tiến Đông, Phường Trung Liệt, Quận Đống Đa,
              Hà Nội - Cơ sở 2.
            </p>
            <p>- Mã số thuế: 0111 2222 33334</p>
          </div>

          <div className="mb-2">
            <p className="font-semibold">Chi nhánh 1:</p>
          </div>
          <div className="space-y-1 mb-6 text-base">
            <p>- Địa chỉ: Số 120 Đường Cầu Giấy, Phường Quan Hoa, Quận Cầu Giấy, Hà Nội.</p>
            <p>- Điện thoại: 0123 456 789 - 0987 654 321</p>
            <p>
              - Phụ trách KD Nghiêm Đức Anh: 0111 111 1111 - Email:
              OGBook@gmail.com
            </p>
            <p>
              - Phụ trách KD Nguyễn Bảo Tuấn: 0222 222 2222 - Email:
              OGBook@gmail.com
            </p>
            <p>
              - Phòng truyền thông - Liên hệ quảng cáo - Hotline: 0333 333 333
              - Email: OGBookAdverise@gmail.com
            </p>
          </div>

          <div className="mb-2">
            <p className="font-semibold">Chi nhánh 2:</p>
          </div>
          <div className="space-y-1 mb-6 text-base">
            <p>- Địa chỉ: Số 45 Đặng Tiến Đông, Phường Trung Liệt, Quận Đống Đa, Hà Nội.</p>
            <p>- Điện thoại: 0123 456 789 - 0987 654 321</p>
            <p>
              - Phụ trách KD Trần Linh Chi: 0777 777 777 - Email:
              OGBook@gmail.com
            </p>
            <p>
              - Phụ trách KD Lê Thị Nhi: 0999 999 999 - Email: OGBook@gmail.com
            </p>
            <p>
              - Phòng truyền thông - Liên hệ quảng cáo - Hotline: 0333 333 333
              - Email: OGBookAdverise@gmail.com
            </p>
          </div>

          <div className="mb-4">
            <p className="italic font-semibold">Ban Quản Trị OGBook</p>
          </div>
        </div>
      </div>
    </main>
    <CuoiTrang />
    </div>
    
);

export default GioiThieu;
