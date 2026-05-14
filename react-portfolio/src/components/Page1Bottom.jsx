import React from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

const Page1Bottom = () => {

    useGSAP(function(){
        gsap.to('#banner',{
            rotate: 360,
            duration: 3,
            repeat: -1,
            ease: 'linear'
        })
    }, [])

  return (
    <div className='absolute left-0 bottom-0 p-24 w-full flex items-end justify-between'>
        <div>
            <h2 className='text-4xl font-[anz02]'> BRAND DESIGN | WEBSITE DESIGN</h2>
            <h3 className='text-4xl font-[anzo3] text-gray-400'> FREELANCE </h3>
            
        </div>
        <div>
            <img id='banner' className="h-32" src="https://logowik.com/content/uploads/images/100-original5165.logowik.com.webp" alt="" />
            <img id='banner' className="h-32" src="https://logowik.com/content/uploads/images/100-original5165.logowik.com.webp" alt="" />
        </div>
    </div>
  )
}

export default Page1Bottom