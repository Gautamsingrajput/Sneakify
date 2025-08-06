import React, { useState, useContext } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Register = () => {
  const [name, setName]       = useState('');
  const [email, setEmail]     = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();
  const { login } = useContext(UserContext);

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post('http://localhost:3000/register', {
        name,
        email,
        password,
      });

      login(res.data.token, res.data.user);

      toast.success('✅ Registered successfully!');
      navigate('/');
    } catch (err) {
      const msg = err.response?.data?.error || '❌ Registration failed';
      toast.error(msg);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-100 flex justify-center items-center">
      <form
        onSubmit={handleRegister}
        className="bg-white p-8 shadow-md rounded-md w-full max-w-sm space-y-4"
      >
        <h2 className="text-2xl font-bold text-center">Create Account</h2>

        <input
          type="text"
          placeholder="Full Name"
          className="w-full p-2 border border-gray-300 rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 border border-gray-300 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 border border-gray-300 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          className="w-full bg-black text-white py-2 rounded hover:bg-neutral-800"
        >
          Register
        </button>

        <p className="text-sm text-center text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="text-black underline hover:text-neutral-800">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
