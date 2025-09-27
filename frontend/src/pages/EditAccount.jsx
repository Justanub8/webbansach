import React, { useState, useEffect } from 'react';
import BackButton from '../components/BackButton';
import Spinner from '../components/Spinner';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import { useSnackbar } from 'notistack';

const EditAccount = () => {
    const [username ,setUserName] = useState('');
    const [email , setEmail] = useState('');
    const [password , setPassword] = useState('');
    const [loading , setLoading] = useState(false);
    const navigate = useNavigate();
    const {id} = useParams();
    const { enqueueSnackbar } = useSnackbar();

    useEffect(() => {
        setLoading(true);
        axios
            .get(`http://localhost:5555/accounts/${id}`)
            .then((response) => {
                setUserName(response.data.username);
                setEmail(response.data.email);
                setPassword(response.data.password);
                setLoading(false);
            })
            .catch((error) => {
                setLoading(false);
                alert('An error happened. Please Check Console')
                console.log(error);
            });
    }, [])

    const handleEditAccount = () => {
        const data  = {
            username,
            email,
            password
        };
        setLoading(true);
        axios
            .put(`http://localhost:5555/accounts/${id}`, data)
            .then(() => {
                setLoading(false);
                enqueueSnackbar('Account Edited Successfully', { variant: 'success'});
                navigate(-1);
            })
            .catch((error) => {
                setLoading(false);
                enqueueSnackbar('Error', { variant: 'error'});
                console.log(error);
            });
    };

    return (
        <div className='p-4'>
          <BackButton />
          <h1 className='text-3xl my-4'>Edit Account</h1>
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
            
            <button className='p-2 bg-sky-300 m-8' onClick={handleEditAccount}>
              Save
            </button>
          </div>
        </div>
    )
}

export default EditAccount
