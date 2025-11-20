import React from 'react'
import Landing from '@/components/sections/Landing'
import Features from '@/components/sections/Features'
import Faq from '@/components/sections/Faq'
import Footer from '@/components/layout/Footer'
import NavBar from '@/components/layout/NavBar'

const page = () => {
  return (
    <div className='w-full'>
      <NavBar />
       <Landing />
       <Features />
       <Faq />
       <Footer />
    </div>
  )
}

export default page