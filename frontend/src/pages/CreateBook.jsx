import React, { useState, useEffect } from 'react';
import BackButton from '../components/BackButton';
import Spinner from '../components/Spinner';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useSnackbar } from 'notistack';

const CreateBooks = () => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [publishYear, setPublishYear] = useState('');
  const [price, setPrice] = useState('');
  const [soldQuantity, setSoldQuantity] = useState('');
  const [remainingQuantity, setRemainingQuantity] = useState('');
  const [description, setDescription] = useState('');
  const [categoryCode, setCategoryCode] = useState('');
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  useEffect(() => {
    axios.get('http://localhost:5555/categorys')
      .then(res => setCategories(res.data.data))
      .catch(err => {
        console.error('Error fetching categories:', err);
        enqueueSnackbar('Failed to load categories', { variant: 'error' });
      });
  }, [enqueueSnackbar]);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      setFile(selected);
      const reader = new FileReader();
      reader.onloadend = () => setPreviewUrl(reader.result);
      reader.readAsDataURL(selected);
    }
  };

  const handleSaveBook = async () => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('author', author);
      formData.append('publishYear', publishYear);
      formData.append('price', price);
      formData.append('soldQuantity', soldQuantity);
      formData.append('remainingQuantity', remainingQuantity);
      formData.append('description', description);
      formData.append('categoryCode', categoryCode);
      if (file) formData.append('image', file);

      await axios.post('http://localhost:5555/books', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      enqueueSnackbar('Book created successfully', { variant: 'success' });
      navigate(-1);
    } catch (error) {
      console.error('Error creating book:',
        error.response || error.request || error.message);
      enqueueSnackbar('Error creating book', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='p-4'>
      <BackButton />
      <h1 className='text-3xl my-4'>Create Book</h1>
      {loading && <Spinner />}
      <div className='flex flex-col border-2 border-sky-400 rounded-xl w-[600px] p-4 mx-auto'>
        {[
          { label: 'Title', value: title, set: setTitle },
          { label: 'Author', value: author, set: setAuthor },
          { label: 'Publish Year', value: publishYear, set: setPublishYear, type: 'number' },
          { label: 'Price', value: price, set: setPrice, type: 'number' },
          { label: 'Sold Quantity', value: soldQuantity, set: setSoldQuantity, type: 'number' },
          { label: 'Remaining Quantity', value: remainingQuantity, set: setRemainingQuantity, type: 'number' },
        ].map(({ label, value, set, type = 'text' }) => (
          <div className='my-2' key={label}>
            <label className='text-xl mr-4 text-gray-500'>{label}</label>
            <input
              type={type}
              value={value}
              onChange={e => set(e.target.value)}
              className='border-2 border-gray-500 px-4 py-2 w-full'
            />
          </div>
        ))}


        <div className='my-2'>
          <label className='text-xl mr-4 text-gray-500'>Category</label>
          <select
            value={categoryCode}
            onChange={e => setCategoryCode(e.target.value)}
            className='border-2 border-gray-500 px-4 py-2 w-full'
          >
            <option value="">-- Select a Category --</option>
            {categories.map(cat => (
              <option key={cat._id} value={cat._id}>{cat.cateName}</option>
            ))}
          </select>
        </div>

        <div className='my-2'>
          <label className='text-xl mr-4 text-gray-500'>Description</label>
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            rows={3}
            className='border-2 border-gray-500 px-4 py-2 w-full'
          />
        </div>


        <div className='my-2 relative'>
          <label className='text-xl text-gray-500 block'>Cover Image</label>
          <input
            id='fileUpload'
            type='file'
            accept='image/*'
            onChange={handleFileChange}
            className='hidden'
          />
          <label
            htmlFor='fileUpload'
            className='absolute right-0 top-6 bg-sky-300 hover:bg-sky-400 text-white px-4 py-2 rounded cursor-pointer'
          >
            Choose File
          </label>
          {previewUrl && (
            <img
              src={previewUrl}
              alt='Preview'
              className='mt-12 max-h-48 object-contain'
            />
          )}
        </div>

        <button
          onClick={handleSaveBook}
          className='p-2 bg-sky-300 m-4 rounded hover:bg-sky-400'
          disabled={loading}
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default CreateBooks;
