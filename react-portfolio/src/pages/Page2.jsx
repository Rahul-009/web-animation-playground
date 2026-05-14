import React, {useEffect} from 'react'
import {useGSAP} from '@gsap/react'
import {ScrollTrigger} from 'gsap/all'
import gsap from 'gsap'

const Page2 = () => {
    gsap.registerPlugin(ScrollTrigger)

    useGSAP(function(){
        gsap.from('.rotateText', {
            transform: 'rotateX(-90deg)', 
            opacity:0,
            duration: 1,
            stagger:1,
            scrollTrigger:{
                trigger: '.rotateText',
                // markers: true,
                start:"top 70%",
                end: "top -80%",
                scrub: 2
            }
        })
    })

    const animation = () => {
        console.log("Hello guys")
    }

    useEffect(()=>{
        animation()
    })

  return (
    <div id='section2' className="bg-white text-center p-15 text-black">
        <h3 className="text-gray-500 font-[anzo1]">anzo.studio 2024 | designed and developed </h3>

        <div className="rotateText mt-40">
            <h1 className="text-[20vw] text-black font-[anzo3] uppercase leading-[20vw] font-bold">IMPACTFUL</h1>
        </div>
        <div className="rotateText">
            <h1 className="text-[20vw] text-black font-[anzo3] uppercase leading-[20vw] font-bold">DESIGN</h1>
        </div>
        <div className="rotateText">
            <h1 className="text-[20vw] text-black font-[anzo3] uppercase leading-[20vw] font-bold">IS THE</h1>
        </div>
        <div className="rotateText">
            <h1 className="text-[20vw] text-black font-[anzo3] uppercase leading-[20vw] font-bold">DESIGN</h1>
        </div>
        <div className="rotateText">
            <h1 className="text-[20vw] text-black font-[anzo3] uppercase leading-[20vw] font-bold">THAT</h1>
        </div>
        <div className="rotateText">
            <canvas className="h-full -translate-x-1/2 left-1/2 absolute bg-red-600 w-[90%]"></canvas>
            <h1 className="text-[20vw] text-black font-[anzo3] uppercase leading-[20vw] font-bold">WORKS</h1>
        </div>


        <div className="flex items-center justify-center scale-75">
            <h1>T E S L A</h1>
            <h1>G O O G L E</h1>
        </div>
        <div className="h-1 w-1/2 relative left-1/2 -translate-x-1/2 bg-black mt-20"></div>
    </div>
    
    
  )
}

export default Page2