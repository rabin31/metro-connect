import React from 'react'
import WhiteButton from '../ui/WhiteButton'

const Footer = () => {
  return (
    <footer className='h-auto w-full py-8'>
         <div className='relative flex flex-col items-center justify-center gap-4 pt-10 md:pt-20 pb-20 md:pb-40 overflow-hidden'>
            <div className='absolute bottom-[-500px] md:bottom-[-1050px] left-1/2 transform -translate-x-1/2 w-full max-w-[2000px]'>
                <img 
              src='/images/redellipse.png' 
              alt='bg' 
              className='w-full h-full object-contain scale-75 md:scale-100' 
            />
            </div>

             <div className='relative z-10 flex flex-col items-center justify-center gap-4 tracking-wide px-4'>
               <h1 className='text-3xl sm:text-4xl md:text-5xl text-center'>Ready to Make a Difference?</h1>
               <p className='text-sm sm:text-md text-center max-w-md md:max-w-none'>Join thousands of citizens already improving their communities</p>
               <WhiteButton title="Join your Metro today" />
             </div>
         </div>
         <div className='px-4 sm:px-8 md:px-16'>
            <div className='py-8 md:py-18 flex flex-col sm:flex-row items-start justify-items-start gap-8 sm:gap-12 md:gap-24 border-t border-b border-[#626262]'>
                <div className='w-full sm:w-auto'>
                    <img src='/images/whitelogo.png' alt='logo' className='object-cover h-6 md:h-8' />
                </div>

                <div className='flex flex-col items-start justify-center gap-3 w-full sm:w-auto'>
                    <a href='#' className='text-sm md:text-md'>Product</a>
                    <a href='#' className='text-sm md:text-md text-[#626262]'>Changlog</a>
                    <a href='#' className='text-sm md:text-md text-[#626262]'>Documantaion</a>
                    <a href='#' className='text-sm md:text-md text-[#626262]'>Product</a>
                </div>

                <div className='flex flex-col items-start justify-center gap-3 w-full sm:w-auto'>
                    <a href='#' className='text-sm md:text-md'>Company</a>
                    <a href='#' className='text-sm md:text-md text-[#626262]'>About</a>
                    <a href='#' className='text-sm md:text-md text-[#626262]'>Careers</a>
                    <a href='#' className='text-sm md:text-md text-[#626262]'>Blog</a>
                </div>

                <div className='flex flex-col items-start justify-center gap-3 w-full sm:w-auto'>
                    <a href='#' className='text-sm md:text-md'>Contact</a>
                    <a href='#' className='text-sm md:text-md text-[#626262]'>Facebook</a>
                    <a href='#' className='text-sm md:text-md text-[#626262]'>Twitter</a>
                    <a href='#' className='text-sm md:text-md text-[#626262]'>Discord</a>
                </div>
            </div>
              
            <div className='pt-6 flex flex-col sm:flex-row items-center justify-between gap-4'>
                <p className='text-xs sm:text-sm text-[#626262] text-center sm:text-left'>© 2025 Metro Connect. All rights reserved.</p>
                <div className='flex items-center justify-center gap-4 sm:gap-6'>
                    <a href='#' className='text-xs sm:text-sm text-[#626262]'>Privacy Policy</a>
                    <a href='#' className='text-xs sm:text-sm text-[#626262]'>Terms of Service</a>
                </div>
            </div>
         </div>
    </footer>
  )
}

export default Footer