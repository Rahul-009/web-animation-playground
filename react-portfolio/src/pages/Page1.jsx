import React, {useRef, useState} from 'react'
// import TiltText from '../components/TiltText'
import Page1Bottom from '../components/Page1Bottom'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import TiltText from '../components/TiltText'

const page1 = () => {
    const tiltRef = useRef(null)
    const [xVal, setxVal] = useState(0)
    const [yVal, setyVal] = useState(0)

    const mouseMoving = (e) => {
        setyVal((e.clientX - tiltRef.current.getBoundingClientRect().x - tiltRef.current.getBoundingClientRect().width/2)/40)
        setxVal(-(e.clientY - tiltRef.current.getBoundingClientRect().y - tiltRef.current.getBoundingClientRect().height/2)/20)

        tiltRef.current.style.transform = `rotateX(${xVal}deg) rotateY(${yVal}deg)`
        // console.log(e.clientX)
    }

    useGSAP(function(){
        gsap.to(tiltRef.current, {
            transform: `rotateX(${xVal}deg) rotateY(${yVal}deg)`,
            duration: 3,
            ease: 'power2.out',
        })
    }, [xVal, yVal])

  return (
    <div id='page1' onMouseMove={(e)=>{
        mouseMoving(e)
    }} className='h-screen relative bg-white p-5'>
        <div id="page1-in" className="shadow-xl relative p-10 shadow-[#749dca] h-full rounded-3xl w-full bg-black rouded-3xl bg-[url(C:\Users\OMEN\Desktop\frontend\react-portfolio\src\assets\bg5.png)] bg-cover bg-center">
          <img className="h-32 ml-20" src="./src/assets/logo.png" alt=""/>
          <TiltText abc={tiltRef}/>
          <Page1Bottom/>
        </div>
      </div>
  )
}

export default page1