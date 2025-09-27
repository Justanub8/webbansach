import React from 'react';

const BookDetailModal = ({ book, onClose }) => {
  if (!book) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-[90%] max-w-xl relative shadow-xl">
        <button
          className="absolute top-3 right-3 text-gray-600 hover:text-red-500 text-2xl"
          onClick={onClose}
        >
          &times;
        </button>

        <img
          src={`http://localhost:5555${book.imageURL}`}
          alt={book.title}
          className="w-full h-64 object-cover rounded mb-4"
        />

        <h2 className="text-2xl font-bold mb-2">{book.title}</h2>

        <p className="text-green-600 font-semibold mb-2">
          Giá: {book.price.toLocaleString()} VNĐ
        </p>
        <p className="text-gray-800 mb-1">
          <span className="font-semibold">Tác giả:</span> {book.author}
        </p>
        <p className="text-gray-800 mb-1">
          <span className="font-semibold">Năm xuất bản:</span> {book.year}
        </p>

        <p className="text-gray-800 mb-1">
          <span className="font-semibold">Đã bán:</span> {book.soldQuantity} cuốn
        </p>
        <p className="text-gray-800 mb-4">
        <span className="font-semibold">Còn lại:</span> {book.remainingQuantity} cuốn
        </p>

        <p className="text-gray-700 mb-4">{book.description || "Không có mô tả."}</p>

        <button className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition">
          Thêm vào giỏ hàng
        </button>
      </div>
    </div>
  );
};

export default BookDetailModal;
