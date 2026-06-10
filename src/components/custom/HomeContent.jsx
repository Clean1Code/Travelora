import React from 'react'
import { Button } from '../ui/Button';
import { Link } from 'react-router-dom';
function HomeContent() {
  return (
    <div className='flex flex-col items-center mx-56 gap-9'>
      <h1 className='font-extrabold text-[60px] text-center mt-16'>
        
        <span className='text-[#f56551]'>Plan Your Perfect Trip </span> 
        with AI-Powered Personalized Itineraries</h1>
        <p className='text-xl text-gray-500 text-center'>Your personal trip planner and travel curator, creating custom itineraries tailored to your interests and budget.</p>

        <Link to="/create-trip">
          <Button>Get Started, It's Free!</Button>
        </Link>

        <img src="/landing.png" className="-mt-20" />
    </div>
  )
}

export default HomeContent;