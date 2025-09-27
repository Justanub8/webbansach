import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { DauTrang, CuoiTrang } from './headerAndFooter';
import BookDetailModal from '../components/home/BookDetailModal';

const CategoryPage = () => {
  const { categoryCode } = useParams();
  const navigate = useNavigate();
  const [selectedBook, setSelectedBook] = useState(null);
  const [categories, setCategories] = useState([]);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);


  useEffect(() => {
    axios.get('http://localhost:5555/categorys')
      .then(res => setCategories(res.data.data))
      .catch(err => console.error('Error fetching categories:', err));
  }, []);

  useEffect(() => {
    if (!categoryCode) return;
    setLoading(true);
    axios.get('http://localhost:5555/books')
      .then(res => {
        const filtered = res.data.data.filter(b => b.categoryCode === categoryCode);
        setBooks(filtered);
      })
      .catch(err => console.error('Error fetching books:', err))
      .finally(() => setLoading(false));
  }, [categoryCode]);

  const currentCategory = categories.find(c => c._id === categoryCode);

  return (
    <>
      <DauTrang />

      <div className="bg-gray-200 py-8">
        <div className="max-w-[1440px] mx-auto px-4">
          
          <div className="text-sm text-gray-600 mb-4">
            Trang chủ / {currentCategory ? currentCategory.cateName : 'Danh mục sách'}
          </div>

          <div className="flex flex-wrap gap-8">
            
            <aside className="w-full md:w-1/4 bg-white p-4 border">
              <h3 className="font-semibold italic text-lg mb-4">Danh mục</h3>
              <ul className="space-y-2">
                {categories.map(cat => (
                  <li key={cat._id}>
                    <button
                      onClick={() => navigate(`/client/books/category/${cat._id}`)}
                      className="hover:text-blue-500"
                    >
                      &gt; {cat.cateName}
                    </button>
                  </li>
                ))}
              </ul>
            </aside>

            <section className="flex-1">
              {categoryCode ? (
                <>
                  <h2 className="text-3xl font-bold mb-6 text-center">
                    {currentCategory?.cateName}
                  </h2>

                  {loading ? (
                    <p className="text-center">Đang tải sách...</p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {books.map(book => (
                        <div
                          key={book._id}
                          className="bg-white border rounded-lg shadow hover:scale-[1.03] transition-all duration-300 p-4 flex flex-col justify-between"
                        >
                          <div onClick={() => setSelectedBook(book)} className="cursor-pointer">
                            <img
                              src={`http://localhost:5555${book.imageURL}`}
                              alt={book.title}
                              className="w-100 h-64 object-cover rounded-md mb-4"
                            />
                          </div>

                          <h3 className="text-lg font-medium text-center mb-2">
                            {book.title}
                          </h3>
                          <p className="text-center text-green-700 text-lg font-semibold mb-4">
                            Giá: {book.price.toLocaleString()} VNĐ
                          </p>
                          <button className="border-2 border-green-600 text-black hover:bg-green-300 hover:text-white transition rounded py-2 font-semibold">
                            Mua hàng
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <>
                  <h2 className="text-3xl font-bold text-center mb-6">
                    Chọn Danh Mục Sách
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categories.map(cat => (
                      <div
                        key={cat._id}
                        className="cursor-pointer bg-white p-4 border rounded-lg shadow hover:scale-105 transition-all duration-300 text-center"
                        onClick={() => navigate(`/client/books/category/${cat._id}`)}
                      >
                        <img
                          src={`http://localhost:5555${cat.cateURL}`}
                          alt={cat.cateName}
                          className="mx-auto w-60 h-60 object-cover rounded-md mb-3"
                        />
                        <p className="text-lg font-medium">{cat.cateName}</p>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </section>
          </div>
        </div>
      </div>
              {selectedBook && (
          <BookDetailModal book={selectedBook} onClose={() => setSelectedBook(null)} />
        )}

      <CuoiTrang />
    </>
  );
};

export default CategoryPage;
