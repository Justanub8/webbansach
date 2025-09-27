import React, { useState, useEffect } from 'react';
import BackButton from '../components/BackButton';
import Spinner from '../components/Spinner';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import { useSnackbar } from 'notistack';

const EditBook = () => {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [publishYear, setPublishYear] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [remainingQuantity, setRemainingQuantity] = useState('');
  const [soldQuantity, setSoldQuantity] = useState('');
  const [categoryCode, setCategoryCode] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams();
  const { enqueueSnackbar } = useSnackbar();

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      setFile(selected);
      const reader = new FileReader();
      reader.onloadend = () => setPreviewUrl(reader.result);
      reader.readAsDataURL(selected);
    }
  };

  useEffect(() => {
    setLoading(true);
    axios
      .get(`http://localhost:5555/books/${id}`)
      .then(({ data }) => {
        const {
          title,
          author,
          publishYear,
          description,
          imageURL,
          price,
          remainingQuantity,
          categoryCode,
          soldQuantity,
        } = data;

        setTitle(title);
        setAuthor(author);
        setPublishYear(publishYear);
        setDescription(description || '');
        setPrice(price);
        setRemainingQuantity(remainingQuantity);
        setCategoryCode(categoryCode);
        setSoldQuantity(soldQuantity);

        if (imageURL) {
          // load existing image as preview
          setPreviewUrl(`http://localhost:5555${imageURL}`);
        }
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        enqueueSnackbar('Failed to fetch book details', { variant: 'error' });
        setLoading(false);
      });
  }, [id, enqueueSnackbar]);

  const handleEditBook = () => {
    const formData = new FormData();
    formData.append('title', title);
    formData.append('author', author);
    formData.append('publishYear', publishYear);
    formData.append('description', description);
    formData.append('price', price);
    formData.append('remainingQuantity', remainingQuantity);
    formData.append('soldQuantity', soldQuantity);
    formData.append('categoryCode', categoryCode);
    if (file) {
      formData.append('image', file);
    }

    setLoading(true);
    axios
      .put(`http://localhost:5555/books/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then(() => {
        enqueueSnackbar('Book updated successfully', { variant: 'success' });
        navigate(-1);
      })
      .catch((error) => {
        console.error(error);
        enqueueSnackbar('Failed to update book', { variant: 'error' });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="p-4">
      <BackButton />
      <h1 className="text-3xl my-4">Edit Book</h1>
      {loading && <Spinner />}

      <div className="flex flex-col border-2 border-sky-400 rounded-xl w-[600px] max-w-full p-4 mx-auto">
        
        <div className="my-4">
          <label className="text-xl mr-4 text-gray-500">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border-2 border-gray-500 px-4 py-2 w-full"
          />
        </div>

      
        <div className="my-4">
          <label className="text-xl mr-4 text-gray-500">Author</label>
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="border-2 border-gray-500 px-4 py-2 w-full"
          />
        </div>

  
        <div className="my-4">
          <label className="text-xl mr-4 text-gray-500">Publish Year</label>
          <input
            type="number"
            value={publishYear}
            onChange={(e) => setPublishYear(e.target.value)}
            className="border-2 border-gray-500 px-4 py-2 w-full"
          />
        </div>

        <div className="my-4">
          <label className="text-xl mr-4 text-gray-500">Price</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="border-2 border-gray-500 px-4 py-2 w-full"
          />
        </div>

        <div className="my-4">
          <label className="text-xl mr-4 text-gray-500">Remaining Quantity</label>
          <input
            type="number"
            value={remainingQuantity}
            onChange={(e) => setRemainingQuantity(e.target.value)}
            className="border-2 border-gray-500 px-4 py-2 w-full"
          />
        </div>

        <div className="my-4">
          <label className="text-xl mr-4 text-gray-500">Sold Quantity</label>
          <input
            type="number"
            value={soldQuantity}
            onChange={(e) => setSoldQuantity(e.target.value)}
            className="border-2 border-gray-500 px-4 py-2 w-full"
          />
        </div>
        <div className="my-4">
          <label className="text-xl mr-4 text-gray-500">Category Code</label>
          <input
            type="text"
            value={categoryCode}
            onChange={(e) => setCategoryCode(e.target.value)}
            className="border-2 border-gray-500 px-4 py-2 w-full"
          />
        </div>

        <div className="my-2 relative">
          <label className="text-xl text-gray-500 block">Cover Image</label>
          <input
            id="fileUpload"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <label
            htmlFor="fileUpload"
            className="absolute right-0 top-6 bg-sky-300 hover:bg-sky-400 text-white px-4 py-2 rounded cursor-pointer"
          >
            Choose File
          </label>
          {previewUrl && (
            <img
              src={previewUrl}
              alt="Preview"
              className="mt-12 max-h-48 object-contain"
            />
          )}
        </div>
        <div className="my-4">
          <label className="text-xl mr-4 text-gray-500">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            className="border-2 border-gray-500 px-4 py-2 w-full resize-none"
          />
        </div>

        <button
          onClick={handleEditBook}
          disabled={loading}
          className={`p-2 text-white rounded ${
            loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-sky-500 hover:bg-sky-600'
          } m-8`}
        >
          {loading ? 'Saving...' : 'Save'}
        </button>
      </div>
    </div>
  );
};

export default EditBook;
