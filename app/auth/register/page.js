'use client'
import React, { useState, useEffect } from 'react';

// ✅ Import JSON directly from Next.js app folder
import provincesData from '@/app/data/en.json';
import NavBar from '@/components/layout/NavBar';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    province: '',
    district: '',
    municipality: '',
    profilePicture: null
  });

  const [provinces, setProvinces] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [municipalities, setMunicipalities] = useState([]);
  const [previewImage, setPreviewImage] = useState(null);

  // Load provinces directly from imported JSON
  useEffect(() => {
    setProvinces(provincesData);
  }, []);

  // Normalize municipality data
  const normalizeMunicipalities = (data) => {
    if (Array.isArray(data)) return data;
    if (typeof data === 'object' && data !== null) return Object.values(data);
    return [];
  };

  // Normalize districts
  const normalizeDistricts = (data) => {
    if (Array.isArray(data)) return data;
    if (typeof data === 'object' && data !== null) return Object.values(data);
    return [];
  };

  // Update districts on province select
  useEffect(() => {
    if (formData.province) {
      const selectedProvince = provinces.find(
        (p) => p.id === parseInt(formData.province)
      );

      if (selectedProvince) {
        const districtsData = normalizeDistricts(selectedProvince.districts);
        setDistricts(districtsData);
        setMunicipalities([]);
        setFormData((prev) => ({ ...prev, district: '', municipality: '' }));
      }
    } else {
      setDistricts([]);
      setMunicipalities([]);
    }
  }, [formData.province, provinces]);

  // Update municipalities on district select
  useEffect(() => {
    if (formData.district) {
      const selectedDistrict = districts.find(
        (d) => d.id === parseInt(formData.district)
      );

      if (selectedDistrict?.municipalities) {
        const municipalitiesData = normalizeMunicipalities(
          selectedDistrict.municipalities
        );
        setMunicipalities(municipalitiesData);
        setFormData((prev) => ({ ...prev, municipality: '' }));
      } else {
        setMunicipalities([]);
      }
    } else {
      setMunicipalities([]);
    }
  }, [formData.district, districts]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];

    if (file) {
      setFormData((prev) => ({ ...prev, profilePicture: file }));

      const reader = new FileReader();
      reader.onloadend = () => setPreviewImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords don't match!");
      return;
    }

    console.log('Form data:', formData);
  };

  const removeProfilePicture = () => {
    setFormData((prev) => ({ ...prev, profilePicture: null }));
    setPreviewImage(null);
  };

  return (
    <div>
      <NavBar />
    <div className='min-h-screen relative w-full flex items-center justify-center overflow-hidden px-4 sm:px-8 md:px-20 lg:px-56 pt-20 md:pt-30 pb-10 md:pb-20'>
      
      <div className='absolute -bottom-40 md:-bottom-60 left-1/2 transform -translate-x-1/2 z-0 w-4/5 md:w-auto'>
        <img 
          src='/images/redellipse.png' 
          alt='background' 
          className='h-auto opacity-70 w-full max-w-2xl'
        />
      </div>

      <div className='relative bg-white h-full w-full max-w-md md:max-w-2xl rounded-md flex flex-col items-center justify-center gap-2 py-8 md:py-12 px-6 sm:px-8 md:px-12'>
        
        <img src='/images/blacklogo.png' alt='main logo' className='object-cover h-8 md:h-10' />
        
        <h1 className='text-black text-xl sm:text-2xl md:text-3xl font-medium text-center'>
          Signup to your account
        </h1>

        <form onSubmit={handleSubmit} className='w-full max-w-2xl space-y-4 md:space-y-6 mt-2 md:mt-4'>
          
          {/* Profile Upload */}
          <div className='flex flex-col items-center space-y-3'>
            <div className='relative'>
              <div className='w-24 h-24 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden bg-gray-50'>
                {previewImage ? (
                  <img src={previewImage} className='w-full h-full object-cover' />
                ) : (
                  <div className='text-gray-400 text-4xl'>+</div>
                )}
              </div>

              {previewImage && (
                <button
                  type='button'
                  onClick={removeProfilePicture}
                  className='absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600'
                >
                  ×
                </button>
              )}
            </div>

            <label className='cursor-pointer'>
              <input type='file' accept='image/*' onChange={handleFileChange} className='hidden' />
              <span className='text-sm text-black font-medium'>
                {previewImage ? 'Change Photo' : 'Upload Profile Picture'}
              </span>
            </label>
          </div>

          {/* Full Name */}
          <div>
            <label className='block text-sm font-medium text-black mb-1 md:mb-2'>Full Name:</label>
            <input 
              type='text'
              name='fullName'
              value={formData.fullName}
              onChange={handleInputChange}
              placeholder='Rabin Thapa'
              className='w-full px-4 py-2 md:py-3 border text-[#626262] border-gray-300 rounded-lg focus:ring-1 focus:ring-black'
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className='block text-sm font-medium text-black mb-1 md:mb-2'>Email:</label>
            <input 
              type='email'
              name='email'
              value={formData.email}
              onChange={handleInputChange}
              placeholder='Enter your email address'
              className='w-full px-4 py-2 md:py-3 border text-[#626262] border-gray-300 rounded-lg focus:ring-1 focus:ring-black'
              required
            />
          </div>

          {/* Province / District / Municipality */}
          <div className='grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6'>

            {/* Province */}
            <div>
              <label className='block text-sm font-medium text-black mb-1 md:mb-2'>Province:</label>
              <select
                name='province'
                value={formData.province}
                onChange={handleInputChange}
                className='w-full px-4 py-2 md:py-3 border text-[#626262] rounded-lg focus:ring-1 focus:ring-black'
                required
              >
                <option value=''>Select Province</option>
                {provinces.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>

            {/* District */}
            <div>
              <label className='block text-sm font-medium text-black mb-1 md:mb-2'>District:</label>
              <select
                name='district'
                value={formData.district}
                onChange={handleInputChange}
                disabled={!formData.province}
                className='w-full px-4 py-2 md:py-3 border text-[#626262] rounded-lg disabled:bg-gray-100'
                required
              >
                <option value=''>Select District</option>
                {districts.map((d) => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
            </div>

            {/* Municipality */}
            <div>
              <label className='block text-sm font-medium text-black mb-1 md:mb-2'>Municipality:</label>
              <select
                name='municipality'
                value={formData.municipality}
                onChange={handleInputChange}
                disabled={!formData.district}
                className='w-full px-4 py-2 md:py-3 border text-[#626262] rounded-lg disabled:bg-gray-100'
                required
              >
                <option value=''>Select Municipality</option>
                {municipalities.map((m) => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Password & Confirm */}
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6'>
            <div>
              <label className='block text-sm font-medium text-black mb-1 md:mb-2'>Password:</label>
              <input 
                type='password'
                name='password'
                value={formData.password}
                onChange={handleInputChange}
                placeholder='Enter your password'
                className='w-full px-4 py-2 md:py-3 border text-[#626262] rounded-lg'
                required
              />
            </div>

            <div>
              <label className='block text-sm font-medium text-black mb-1 md:mb-2'>Confirm Password:</label>
              <input 
                type='password'
                name='confirmPassword'
                value={formData.confirmPassword}
                onChange={handleInputChange}
                placeholder='Confirm your password'
                className='w-full px-4 py-2 md:py-3 border text-[#626262] rounded-lg'
                required
              />
            </div>
          </div>

          {/* Buttons */}
          <div className='space-y-3 md:space-y-4'>
            <button
              type='submit'
              onClick={() => window.location.href = '/user/dashboard'}
              className="h-10 w-full bg-black text-white rounded-md border-[0.5px] border-[#626262] hover:scale-[1.02] transition"
            >
              Create Account
            </button>

            <button
              type='button'
              onClick={() => window.location.href = '/auth/login'}
              className="h-10 w-full bg-white text-black rounded-md border-[0.5px] border-[#626262] hover:scale-[1.02] transition"
            >
              Already have an account? Log In
            </button>
          </div>

          {/* Divider */}
          <div className='flex items-center justify-center space-x-4'>
            <div className='flex-1 h-px bg-[#626262]' />
            <p className='text-sm text-[#626262] whitespace-nowrap'>or continue with</p>
            <div className='flex-1 h-px bg-[#626262]' />
          </div>

          {/* Google */}
          <button
            type='button'
            className="h-10 w-full bg-black text-white rounded-md border-[0.5px] border-[#626262] hover:scale-[1.02] transition"
          >
            Sign up with Google
          </button>

          <p className='text-xs text-center text-[#626262]'>
            By clicking on sign in, you agree to our Terms of <br />Service and Privacy Policy
          </p>

        </form>
      </div>
    </div>
    </div>
  );
};

export default RegisterPage;
