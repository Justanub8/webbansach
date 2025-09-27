import React, { useState, useEffect } from 'react';
import BackButton from '../components/BackButton';
import Spinner from '../components/Spinner';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useSnackbar } from 'notistack';

const CreateCategorys = () => {
  const [cateName, setCateName] = useState('');
  const [cateDescript, setCateDescript] = useState('');
  const [cateURLFile, setCateURLFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  useEffect(() => {
    if (!cateURLFile) {
      setPreviewUrl(null);
      return;
    }
    const objectUrl = URL.createObjectURL(cateURLFile);
    setPreviewUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [cateURLFile]);

  const handleSaveCategory = async () => {
    if (!cateName.trim() || !cateDescript.trim() || !cateURLFile) {
      enqueueSnackbar('Vui lòng điền đủ tên, mô tả và chọn ảnh', { variant: 'warning' });
      return;
    }

    const formData = new FormData();
    formData.append('cateName', cateName);
    formData.append('cateDescript', cateDescript);
    formData.append('cateURL', cateURLFile);

    setLoading(true);
    try {
      await axios.post(
        'http://localhost:5555/categorys',
        formData,
        { headers: { 'Content-Type': 'multipart/form-data' } }
      );
      enqueueSnackbar('Tạo category thành công', { variant: 'success' });
      navigate(-1);
    } catch (error) {
      console.error(error.response || error.message);
      enqueueSnackbar('Lỗi khi tạo category', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4">
      <BackButton />
      <h1 className="text-3xl my-4">Create Category</h1>
      {loading && <Spinner />}

      <div className="flex flex-col border-2 border-sky-400 rounded-xl w-[600px] p-4 mx-auto">

        <div className="my-4">
          <label className="text-xl mr-4 text-gray-500">Name</label>
          <input
            type="text"
            value={cateName}
            onChange={(e) => setCateName(e.target.value)}
            className="border-2 border-gray-500 px-4 py-2 w-full"
          />
        </div>

       
        <div className="my-4">
          <label className="text-xl mr-4 text-gray-500">Description</label>
          <input
            type="text"
            value={cateDescript}
            onChange={(e) => setCateDescript(e.target.value)}
            className="border-2 border-gray-500 px-4 py-2 w-full"
          />
        </div>

        <div className="my-4">
          <label className="text-xl mr-4 text-gray-500">Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setCateURLFile(e.target.files[0])}
            className="w-full"
          />
        </div>

        {previewUrl && (
          <div className="my-4">
            <label className="text-xl mr-4 text-gray-500">Preview</label>
            <img
              src={previewUrl}
              alt="Category Preview"
              className="max-h-48 border-2 border-gray-300 p-2 rounded"
            />
          </div>
        )}

        <button
          className="p-2 bg-sky-300 m-8 hover:bg-sky-400 transition disabled:opacity-50"
          onClick={handleSaveCategory}
          disabled={loading}
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default CreateCategorys;
