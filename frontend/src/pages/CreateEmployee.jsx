import React, { useState } from 'react';
import BackButton from '../components/BackButton';
import Spinner from '../components/Spinner';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useSnackbar } from 'notistack';

const CreateEmployee = () => {
  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState('');
  const [position, setPosition] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  const handleSaveEmployee = () => {
    const data = {
      fullName,
      age: Number(age),
      position,
      email,
      phoneNumber,
    };

    setLoading(true);
    axios
      .post('http://localhost:5555/employees', data)
      .then(() => {
        setLoading(false);
        enqueueSnackbar('Employee created successfully', { variant: 'success' });
        navigate(-1);
      })
      .catch((error) => {
        setLoading(false);
        enqueueSnackbar('Error creating employee', { variant: 'error' });

        if (error.response) {
          console.error('Server responded with:', error.response.data);
        } else if (error.request) {
          console.error('No response received:', error.request);
        } else {
          console.error('Request setup error:', error.message);
        }
      });
  };

  return (
    <div className='p-4'>
      <BackButton />
      <h1 className='text-3xl my-4'>Create New Employee</h1>
      {loading ? <Spinner /> : ''}
      <div className='flex flex-col border-2 border-sky-400 rounded-xl w-[600px] p-4 mx-auto'>

        <div className='my-4'>
          <label className='text-xl text-gray-500'>Full Name</label>
          <input
            type='text'
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className='border-2 border-gray-500 px-4 py-2 w-full mt-2'
          />
        </div>

        <div className='my-4'>
          <label className='text-xl text-gray-500'>Age</label>
          <input
            type='number'
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className='border-2 border-gray-500 px-4 py-2 w-full mt-2'
          />
        </div>

        <div className='my-4'>
          <label className='text-xl text-gray-500'>Position</label>
          <input
            type='text'
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            className='border-2 border-gray-500 px-4 py-2 w-full mt-2'
          />
        </div>

        <div className='my-4'>
          <label className='text-xl text-gray-500'>Email</label>
          <input
            type='email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className='border-2 border-gray-500 px-4 py-2 w-full mt-2'
          />
        </div>

        <div className='my-4'>
          <label className='text-xl text-gray-500'>Phone Number</label>
          <input
            type='text'
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            className='border-2 border-gray-500 px-4 py-2 w-full mt-2'
          />
        </div>

        <button
          className='p-2 bg-sky-300 rounded hover:bg-sky-400 transition duration-200 mt-6'
          onClick={handleSaveEmployee}
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default CreateEmployee;
