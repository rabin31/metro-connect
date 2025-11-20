import React from 'react'
import WhiteButton from '../ui/WhiteButton'
import BlackButton from '../ui/BlackButton'
import Link from 'next/link'

const Landing = () => {
  return (
    <div className='relative min-h-screen w-full pb-4'>
        {/* Red ellipse positioned behind content */}
        <div className='absolute top-[4rem] inset-0 z-0 flex items-center justify-center overflow-hidden'>
           <img 
             src='/images/redellipse.png' 
             alt='background blur' 
             className='w-full min-w-[800px] sm:min-w-[1000px] md:min-w-[1200px] h-auto max-h-none opacity-80 scale-150 sm:scale-125 md:scale-100' 
           />
        </div>
        
        {/* Content positioned above the ellipse */}
        <div className='relative z-10 flex flex-col items-center justify-center gap-6 h-auto pt-32 px-4 sm:px-6'>
            <p className='text-sm text-[#F17463]'>For fast moving engineering teams.</p>
            <h1 className='text-4xl sm:text-5xl md:text-6xl text-center'>
                Connecting Citizens With <br className='hidden sm:block'/> 
                Their Local <span className='text-[#F17463]'>Government</span>
            </h1>
            <p className='text-sm sm:text-md text-center max-w-2xl md:max-w-none tracking-wide'>
                Bridging the gap between communities and local administration through{' '}
                <br className='hidden md:block'/> 
                transparent, efficient digital communication and real-time service delivery.
            </p>
            <div className='flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6'>
                <Link href='/auth/register'><WhiteButton title="Get Started" /></Link>
                <Link href='/admin/dashboard'><BlackButton title="Officials Login" /></Link>
            </div>

            <div className='w-full px-4 sm:px-8 md:px-18 py-8 md:py-10 flex justify-center'>
                <div className='relative max-w-6xl w-full'>
                    <img 
                      src='/images/admin.png' 
                      alt='admin' 
                      className='w-full h-auto object-contain'
                    />
                </div>
            </div>
        </div>
        <div className='h-auto pt-16 flex flex-col items-center justify-center gap-6 tracking-wider'>
               <p className='text-white tracking-wider font-normal'>Trusted by government sectors</p>
               <div className='h-38 w-full py-4 flex flex-wrap sm:flex-nowrap items-center justify-center'>
                   
                   {/* 1*/}
                    <div className='h-24 sm:h-full w-1/2 sm:w-[25%] border-t-[0.5px] border-r-[0.5px] border-b-[0.5px] border-white/30 flex flex-col items-center justify-center gap-2'>
                         <h3 className='text-[#FF383C] text-2xl sm:text-3xl md:text-4xl'>
                           2450+
                         </h3>
                         <p className='text-white text-xs sm:text-sm'>Issues Resolved</p>
                    </div>

                    {/* 2*/}
                    <div className='h-24 sm:h-full w-1/2 sm:w-[25%] border-t-[0.5px] border-b-[0.5px] border-r-[0.5px] border-white/30 flex flex-col items-center justify-center gap-2'>
                         <h3 className='text-[#FF383C] text-2xl sm:text-3xl md:text-4xl'>
                           45+
                         </h3>
                         <p className='text-white text-xs sm:text-sm'>Active Communities</p>
                    </div>

                    {/* 3*/}
                    <div className='h-24 sm:h-full w-1/2 sm:w-[25%] border-b-[0.5px] border-t-[0.5px] border-r-[0.5px] sm:border-b-[0.5px] border-white/30 flex flex-col items-center justify-center gap-2'>
                         <h3 className='text-[#FF383C] text-2xl sm:text-3xl md:text-4xl'>
                           15000+
                         </h3>
                         <p className='text-white text-xs sm:text-sm'>Engaged Citizens</p>
                    </div>

                    {/* 4*/}
                    <div className='h-24 sm:h-full w-1/2 sm:w-[25%] border-b-[0.5px] border-t-[0.5px] border-white/30 flex flex-col items-center justify-center gap-2'>
                         <h3 className='text-[#FF383C] text-2xl sm:text-3xl md:text-4xl'>
                           12+
                         </h3>
                         <p className='text-white text-xs sm:text-sm'>Budget Reports</p>
                    </div>
               </div>
        </div>
    </div>
  )
}

export default Landing