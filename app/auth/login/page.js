'use client'
import NavBar from '@/components/layout/NavBar';
import Link from 'next/link';
import React, { useState } from 'react';

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login form data:', formData);

    // Add your login API request here
  };

  return (
    <div>
      <NavBar />
    <div className='min-h-screen relative w-full flex items-center justify-center overflow-hidden px-4 sm:px-8 md:px-20 lg:px-56 pt-20 md:pt-30 pb-10 md:pb-20'>

      {/* Red Ellipse Background */}
      <div className='absolute -bottom-40 md:-bottom-60 left-1/2 transform -translate-x-1/2 z-0 w-4/5 md:w-auto'>
        <img 
          src='/images/redellipse.png' 
          alt='background' 
          className='h-auto opacity-70 w-full max-w-2xl'
        />
      </div>

      {/* White Box */}
      <div className='relative bg-white w-full max-w-md md:max-w-xl rounded-md flex flex-col items-center justify-center gap-2 py-10 md:py-12 px-6 sm:px-8 md:px-12 z-10'>

        {/* Logo */}
        <img src='/images/blacklogo.png' alt='main logo' className='h-8 md:h-10 object-cover' />

        <h1 className='text-black text-xl sm:text-2xl md:text-3xl font-medium text-center'>
          Login to your account
        </h1>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className='w-full space-y-4 md:space-y-6 mt-4'>

          {/* Email */}
          <div>
            <label className='block text-sm font-medium text-black mb-1 md:mb-2'>
              Email:
            </label>
            <input 
              type='email'
              name='email'
              value={formData.email}
              onChange={handleInputChange}
              placeholder='Enter your email address'
              className='w-full px-4 py-2 md:py-3 border border-gray-300 rounded-lg text-[#626262]
               focus:ring-1 focus:ring-black focus:border-transparent outline-none transition-all'
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className='block text-sm font-medium text-black mb-1 md:mb-2'>
              Password:
            </label>
            <input 
              type='password'
              name='password'
              value={formData.password}
              onChange={handleInputChange}
              placeholder='Enter your password'
              className='w-full px-4 py-2 md:py-3 border border-gray-300 rounded-lg text-[#626262]
               focus:ring-1 focus:ring-black focus:border-transparent outline-none transition-all'
              required
            />
          </div>

          {/* Login Button */}
          <button
            type='submit'
            onClick={() => window.location.href = '/user/dashboard'}
            className="h-9 md:h-10 w-full px-6 bg-black text-white rounded-md text-xs md:text-sm 
                      border-[0.5px] border-[#626262] transition-all duration-200 ease-out
                      hover:shadow-md hover:scale-[1.02] hover:cursor-pointer"
          >
            Login
          </button>
          

          {/* Go to Signup */}
          <button
            type='button'
            onClick={() => window.location.href = '/auth/register'}
            className="h-9 md:h-10 w-full px-6 bg-white text-black rounded-md text-xs md:text-sm 
                      border-[0.5px] border-[#626262] transition-all duration-200 ease-out
                      hover:shadow-md hover:scale-[1.02] hover:cursor-pointer"
          >
            Don't have an account? Sign Up
          </button>

          {/* Divider */}
          <div className='flex items-center justify-center space-x-2 md:space-x-4'>
            <div className='flex-1 h-px bg-[#626262]'></div>
            <p className='text-xs md:text-sm text-[#626262] whitespace-nowrap'>or continue with</p>
            <div className='flex-1 h-px bg-[#626262]'></div>
          </div>

          {/* Google Login */}
          <button
            type='button'
            className="h-9 md:h-10 w-full px-6 bg-black text-white rounded-md text-xs md:text-sm 
                      border-[0.5px] border-[#626262] transition-all duration-200 ease-out
                      hover:shadow-md hover:scale-[1.02] hover:cursor-pointer"
          >
            Login with Google
          </button>

        </form>

        {/* Terms */}
        <p className='text-xs md:text-sm text-center text-[#626262] whitespace-nowrap mt-4'>
          By logging in, you agree to our Terms of <br />Service and Privacy Policy
        </p>
      </div>
    </div>
    </div>
  );
};

export default LoginPage;
