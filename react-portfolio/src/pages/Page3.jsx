import React from 'react'

const Page3 = () => {
  return (
    <div className='relative h-screen bg-white flex items-center justify-center'>
        <img className="absolute z-20" src="https://www.magnific.com/free-photos-vectors/laptop"/>
        <video autoPlay loop muted className='h-[70vh] w-[50vw] object-cover' src="https://www.youtube.com/watch?v=YoOG5H4603Y"/>
        <div className="h-0.5 w-2/3 top-[30%] absolute z-0 bg-black"></div>
        <div className="h-0.5 w-3/5 top-[60%] absolute z-0 bg-black"></div>
        <div className="h-0.5 w-4/5 top-[75%] absolute z-0 bg-black"></div>
    </div>
  )
}

export default Page3