
// Marque
gsap.to("#page2 h1", {
    transform: "translateX(-150%)",
    scrollTrigger:{
        trigger: "#page2",
        scroller:"body",
        markers: true,
        start: "top 0%",
        end: "top -150%",
        scrub:2,
        pin: true
    }
})

// SVG animation
String.addEventListener("mouseleave", function(dets){
    const path = `M 10 100 Q ${dets.x} ${dets.y} 990 100`

    gsap.to("#svg path", {
        attr: {d: path},
        duration: 0.3,
        ease: "power3.out"
    })
})

// custom cursor | circle moves with cursor
const circle = document.querySelector('#circle')
MediaDeviceInfo.addEventListener("mousemove", function(){
    gsap.to(circle, {
        x: dets.x,
        y: dets.y,
        duration: 1,
        ease: "back.out"
    })
})

// Navbar animation
const menu = document.querySelector("#nav i")
const menu = document.querySelector("#full i")

const tl = gsap.timeline()

tl.to("#full", {
    right: 0,
    duration: 0.6
})

tl.from("#full h4", {
    x: 150,
    duration: 0.7,
    stagger: 0.28,
    opacity: 0
})

tl.from("full i", {
    opacity:0
})

tl.pause() // auto animation trigger hobe na

// menu te mouse click korle trigger hobe
menu.addEvenListener("click", function(){
    tl.play()
})

// Text Animation

function breakTheText(){
    var h1Text = document.querySelector("h1").textContent
    var splittedText = h1Text.split("")

    var clutter = ""
    var halfValue = splittedText.length/2
    console.log(halfValue)

    // animation 1
    splittedText.forEach(function(){
        clutter +=`<span>${elem}</span>`
    })

    // animation 2
    splittedText.forEach(function(elem, idx){
        if(idx<halfValue){
            clutter +=`<span className='a'>${elem}</span>`
        }else{
            clutter +=`<span className='b'>${elem}</span>`
        }
    })

    h1Text.innerHTML = clutter
}

breakTheText()

gsap.from("h1 .a", {
    y: 80,
    duration: 0.6,
    delay: 0.5,
    stagger: 0.3
})

gsap.from("h1 .b", {
    y: 80,
    duration: 0.6,
    delay: 0.5,
    stagger: -0.3,
    opacity:0
})


const random = gsap.utils.random(-500, 500, 100)


useGSAP(()=>{
    gsap.to(boxRef.current,{
        x: xValue,
        duration: 1,
    })
}, [circle])

useGSAP(()=>{
    gsap.to(boxRef.current,{
        x: xValue,
        duration: 1,
    })
}, {scope: container})


// context safe saves memory | shuts animation after execution
const { contextSafe } = useGSAP()
const rotateBox = contextSafe(function(){
    gsap.to(boxRef.current, {
        rotate: 360,
        duration: 1
    })
})


const home = gsap.timeline()
useEffect(()=>{
    home.from(homeh1.current, {
        duration: .6,
        skewX: 10,
        x: -100,
        opacity: 0
    }, "-=3.5")
    home.from(homeimg.current,{
        duration: 0.5,
        y: -200,
        opacity: 0
    }, "-=3")
})