import React from 'react'
import Questions from '../layout/Questions'

const Faq = () => {
  return (
    <div className='h-auto w-full tracking-wider py-6 sm:py-8 space-y-4 sm:space-y-6 px-4 sm:px-6'>
            <div className='flex flex-col items-center justify-between gap-2'>
                <p className='text-xs sm:text-sm text-[#F17463]'>FAQ's</p>
                <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-center'>
                    Questions and <br className='hidden sm:block' /> 
                    Answers
                </h1>
            </div>
     
        {/* Questions component */}
            <div className='h-auto w-full'>
                <Questions />
            </div>
        </div>
  )
}

export default Faq