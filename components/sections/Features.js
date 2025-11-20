import React from 'react'
import BentoGrid from '../layout/BentoGrid'

const Features = () => {
  return (
    <div className='h-auto w-full tracking-wider py-18 sm:py-12 md:py-16 space-y-4 sm:space-y-6 px-4 sm:px-6'>
        <div className='flex flex-col items-center justify-between gap-2'>
            <p className='text-xs sm:text-sm text-[#F17463]'>How it works</p>
            <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-center'>Key Features</h1>
            <p className='text-xs sm:text-sm text-center max-w-md md:max-w-none'>
                Transforming municipal administration through technology.
            </p>
        </div>
 
    {/* Bento grid */}
        <div className='h-auto w-full'>
            <BentoGrid />
        </div>
    </div>
  )
}

export default Features