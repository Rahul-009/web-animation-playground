import React from 'react'

const TiltText = ({ abc }) => {
  return (
    <div id='tiltDiv' ref={abc} className='mt-40'>
            <h1 className='text-[4.2vw] leading-[4vw] text-white uppercase font-[anzo1] font-bold'>I am <span className='text-black'>Software</span></h1>
            <h1 className='text-[8.2vw] leading-[7vw] uppercase text-white font-[anzo1] font-bold'>Engineer</h1>
            <h1 className='text-[8.2vw] leading-[6vw] uppercase font-[anzo1] text-white font-bold'>To Hire</h1>
        </div>
  )
}

export default TiltText