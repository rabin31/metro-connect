import React from 'react';

export default function FeatureGrid() {
  return (
    <div className="min-h-screen w-full p-4 sm:p-6 md:p-8">
      <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6">
        {/* First Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6">
          {/* Map-Based Reporting - 65% width */}
          <div className="md:col-span-8 border border-[#626262] rounded-lg p-4 sm:p-6 md:p-8 relative overflow-hidden">
            {/* Ellipse background for entire card */}
            <div className="absolute inset-0 -z-10">
                <img 
                src='/images/redellipse.png' 
                alt='background ellipse' 
                className='w-full h-full object-cover opacity-10'
                />
            </div>
            
            <div className="mb-4 relative z-10">
                <h2 className="text-white text-xl sm:text-2xl font-normal mb-2">
                Map-Based Reporting
                </h2>
                <p className="text-gray-400 text-xs sm:text-sm mt-3">
                Report issues directly on an interactive map.
                </p>
            </div>
            
            <div className="flex items-center justify-center h-32 sm:h-40 md:h-48 relative z-10">
                <img 
                src='/images/map.png' 
                alt='interactive map' 
                className='w-40 h-40 sm:w-52 sm:h-52 md:w-60 md:h-60 object-contain'
                />
            </div>
            </div>

          {/* Emergency Alerts - 35% width */}
          <div className="md:col-span-4 relative overflow-hidden border border-[#626262] rounded-lg p-4 sm:p-6 md:p-8">

             {/* Ellipse background for entire card */}
            <div className="absolute inset-0 -z-10">
                <img 
                src='/images/redellipse.png' 
                alt='background ellipse' 
                className='w-full h-full object-cover opacity-10'
                />
            </div>

            <div className="mb-4">
              <h2 className="text-white text-xl sm:text-2xl font-normal mb-2">Emergency Alerts</h2>
              <p className="text-gray-400 text-xs sm:text-sm mt-3">
                Receive critical alerts and announcements instantly.
              </p>
            </div>
            
           <div className="flex items-center justify-center h-32 sm:h-40 md:h-48 relative z-10">
                <img 
                src='/images/emergency.png' 
                alt='interactive map' 
                className='w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 object-contain'
                />
            </div>
          </div>
        </div>

        {/* Second Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6">
          
          {/* Community Engagement - 35% width */}
          <div className="md:col-span-4 relative overflow-hidden border border-[#626262] rounded-lg p-4 sm:p-6 md:p-8">

             {/* Ellipse background for entire card */}
            <div className="absolute inset-0 -z-10">
                <img 
                src='/images/redellipse.png' 
                alt='background ellipse' 
                className='w-full h-full object-cover opacity-10'
                />
            </div>

            <div className="mb-4">
              <h2 className="text-white text-xl sm:text-2xl font-normal mb-2">Community Engagement</h2>
              <p className="text-gray-400 text-xs sm:text-sm mt-3">
                Collaborate with officials and neighbors.
              </p>
            </div>
            
            <div className="flex items-center justify-center h-32 sm:h-40 md:h-48 relative z-10">
                <img 
                src='/images/community.png' 
                alt='interactive map' 
                className='w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 object-contain'
                />
            </div>
          </div>

          {/* Service Tracking - 65% width */}
          <div className="md:col-span-8 relative overflow-hidden border border-[#626262] rounded-lg p-4 sm:p-6 md:p-8">

          {/* Ellipse background for entire card */}
            <div className="absolute inset-0 -z-10">
                <img 
                src='/images/redellipse.png' 
                alt='background ellipse' 
                className='w-full h-full object-cover opacity-10'
                />
            </div>

            <div className="mb-4">
              <h2 className="text-white text-xl sm:text-2xl font-normal mb-2">Service Tracking</h2>
              <p className="text-gray-400 text-xs sm:text-sm mt-3">
                Monitor status of requests in real-time.
              </p>
            </div>
            
            <div className="flex items-center justify-center h-32 sm:h-40 md:h-48 relative z-10">
                <img 
                src='/images/service.png' 
                alt='interactive map' 
                className='w-40 h-40 sm:w-52 sm:h-52 md:w-60 md:h-60 object-contain'
                />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}