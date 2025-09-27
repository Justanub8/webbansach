import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { DauTrang, CuoiTrang } from '../clientPages/headerAndFooter';

const Homepage = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    axios.get('/categorys')
      .then(res => setCategories(res.data.data))
      .catch(err => console.error(err));
  }, []);
  
  return (
    <>
      <DauTrang />
      <div className="bg-gray-100 py-8">
        <div className="max-w-[1440px] mx-auto px-4">
          <div className="mb-8">
            <img
              src="/img/banner.jpg"
              alt="Banner"
              className="w-full max-h-[500px] object-cover rounded shadow"
            />
          </div>

          <h2 className="text-3xl font-bold text-center mb-8">Danh mục sách</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <div
                key={cat.code}
                className="bg-white border rounded-lg shadow hover:scale-105 transition-all duration-300 cursor-pointer text-center"
                onClick={() => navigate(`/books/category/${cat.code}`)}
              >
                <div className="p-4">
                  <p className="text-lg font-semibold">{cat.name}</p>
                </div>
                <div className="my-4">
                  <span className='text-xl mr-4 text-gray-500'>Image</span>
                  <img

                    src={`http://localhost:5555$/uploads/{cat.cateURL}`}
                    alt={cat.name}
                    className="w-full h-auto object-cover rounded-t"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <CuoiTrang />
    </>
  );
};

export default Homepage;
