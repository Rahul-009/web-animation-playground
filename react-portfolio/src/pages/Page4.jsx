import React from 'react'

const Page4 = () => {
  return (
    <div className='h-screen relative p-10 bg-white'>
        <div className='h-full overflow-hidden w-full bg-black rounded-[50px]'>
            <video autoPlay loop muted className='object-cover' src="/src/assets/moon.mp4"/>
            <h1 className='font-[anzo1] text-[20vw] absolute uppercase left-20 -bottom-5 text-white'>About</h1>
        </div>
    </div>
  )
}

export default Page4