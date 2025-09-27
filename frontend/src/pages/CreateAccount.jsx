import React, { useState } from 'react';
import BackButton from '../components/BackButton';
import Spinner from '../components/Spinner';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useSnackbar } from 'notistack';


const CreateAccount = () => {
    const [username ,setUserName] = useState('');
    const [email , setEmail] = useState('');
    const [role , setRole] = useState('client');
    const [password , setPassword] = useState('');
    const [loading , setLoading] = useState(false);
    const navigate = useNavigate();
    const { enqueueSnackbar } = useSnackbar();


    const handleSaveAccount = () => {
    const data  = {
        username,
        email,
        password,
        role,
    };
    setLoading(true);
    axios
        .post('http://localhost:5555/accounts', data)
        .then(() => {
            setLoading(false);
            enqueueSnackbar('Account Created successfully', { variant: 'success'});
            navigate(-1);
        })
        .catch((error) => {
            setLoading(false);
            enqueueSnackbar('Error' , { variant : 'error'});

            if (error.response) {
                console.error('Server responded with:', error.response.data);
              } 
            else if (error.request) {
                console.error('No response received:', error.request);
              } 
            else {
                console.error('Request setup error:', error.message);
              }
        });
    };



  return (
    <div className='p-4'>
      <BackButton />
      <h1 className='text-3xl my-4'>Create New Account</h1>
      {loading ? <Spinner /> : ''}
      <div className='flex flex-col border-2 border-sky-400 rounded-xl w-[600px] p-4 mx-auto'>
        <div className='my-4'>
          <label className='text-xl mr-4 text-gray-500'>Username</label>
          <input
            type='text'
            value={username}
            onChange={(e) => setUserName(e.target.value)}
            className='border-2 border-gray-500 px-4 py-2 w-full'
          />
        </div>
        <div className='my-4'>
          <label className='text-xl mr-4 text-gray-500'>Email</label>
          <input
            type='text'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className='border-2 border-gray-500 px-4 py-2  w-full '
          />
        </div>
        <div className='my-4'>
          <label className='text-xl mr-4 text-gray-500'>Password</label>
          <input
            type='text'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className='border-2 border-gray-500 px-4 py-2  w-full '
          />
        </div>
        <div className='my-4'>
          <label className='text-xl mr-4 text-gray-500'>Role</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className='border-2 border-gray-500 px-4 py-2 w-full'
          >
            <option value='employee'>Employee</option>
            <option value='client'>Client</option>
          </select>
        </div>
        <button className='p-2 bg-sky-300 m-8' onClick={handleSaveAccount}>
          Save
        </button>
      </div>
    </div>
  );
}

export default CreateAccount;