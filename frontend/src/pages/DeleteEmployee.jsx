import React, { useState } from 'react';
import BackButton from '../components/BackButton';
import Spinner from '../components/Spinner';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import { useSnackbar } from 'notistack';

const DeleteEmployee = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();
  const { enqueueSnackbar } = useSnackbar();

  const handleDeleteEmployee = () => {
    setLoading(true);
    axios
      .delete(`http://localhost:5555/employees/${id}`)
      .then(() => {
        setLoading(false);
        enqueueSnackbar('Employee deleted successfully', { variant: 'success' });
        navigate(-1);
      })
      .catch((error) => {
        setLoading(false);
        enqueueSnackbar('Error deleting employee', { variant: 'error' });
        console.error(error);
      });
  };

  return (
    <div className='p-4'>
      <BackButton />
      <h1 className='text-3xl my-4'>Delete Employee</h1>
      {loading ? <Spinner /> : ''}
      <div className='flex flex-col items-center border-2 border-red-400 rounded-xl w-[600px] p-8 mx-auto'>
        <h3 className='text-2xl text-center'>Are you sure you want to delete this employee?</h3>
        <button
          className='p-4 bg-red-600 text-white m-8 w-full rounded hover:bg-red-700 transition'
          onClick={handleDeleteEmployee}
        >
          Yes, Delete
        </button>
      </div>
    </div>
  );
};

export default DeleteEmployee;
