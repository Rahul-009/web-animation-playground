import React from 'react'
import 'remixicon/fonts/remixicon.css'

const Header = () => {
  return (
    <div className='absolute w-full z-10 p-20 flex fixed items-center justify-end'>
        <button className='bg-black border-2 px-6 py-3 text-xl rounded-full hover:bg-gray-800 text-white'>Hire me</button>
        <i className="ri-more-2-fill text-white"></i>
    </div>
  )
}

export default Header