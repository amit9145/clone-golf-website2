var crsr = document.querySelector("#cursor")
var blur = document.querySelector("#cursor-blur")

gsap.set(crsr, { xPercent: -50, yPercent: -50 })
gsap.set(blur, { xPercent: -50, yPercent: -50 })

document.addEventListener("mousemove",function(dets){
    gsap.to(crsr,{
        left: dets.x+"px",
        top: dets.y+"px",
        duration: 0.2,
        ease: "power2.out"
    })
    gsap.to(blur,{
        left: dets.x+"px",
        top: dets.y+"px",
        duration: 0.7,
        ease: "power2.out"
    })
})

var h4all = document.querySelectorAll("#nav h4, #nav-buttons button")
h4all.forEach(function(elem){
    elem.addEventListener("mouseenter",function(){
        gsap.to(crsr,{
            scale: 4,
            backgroundColor: "transparent",
            boxShadow: "0 0 0 0.5px #ffffff",
            duration: 0.3,
            ease: "power2.out"
        })
    })
    elem.addEventListener("mouseleave",function(){
        gsap.to(crsr,{
            scale: 1,
            backgroundColor: "#95c11e",
            boxShadow: "none",
            duration: 0.3,
            ease: "power2.out"
        })
    })
})



gsap.to("#nav",{
    backgroundColor:"#000000",
    duration:0.5,
    height:"110px",
    scrollTrigger:{
        trigger:"#nav",
        scroller:"body",
        markers:true,
        start:"top -10%",
        end:"top -11%",
        scrub:1,

    }
   
}

)

gsap.to("#main",{
    backgroundColor:"#000000",
    scrollTrigger:{
        trigger:"#main",
        scroller:"body",
        // markers:true,
        start:"top -30vh",
        end:"top -80vh",
        scrub:2,
    }


}

)
gsap.from("#about-us img,#about-us-in",{
    y:40,
    opacity:0,
    duration:1,
    immediateRender:true,
    scrollTrigger:{
         trigger:"#about-us",
         scroller:"body",
         start:"top 45%",
         end:"top 25%",
         scrub:2
    }
}
)
gsap.from(".card",{
    scale:0.8,
    opacity:0,
    duration:1,
    immediateRender:true,
    scrollTrigger:{
         trigger:".card",
         scroller:"body",
         start:"top 100%",
         end:"top 60%",
         scrub:1
    }
})
gsap.from("#colon1",{
    y:-70,
    x:-70,
    scrollTrigger:{
        trigger:"#colon1",
        scroller:"body",
        // markers:true,
        start:"top 55%",
        end:"top 45%",
        scrub:4
    }
})
gsap.from("#colon2",{
    y:70,
    x:70,
    scrollTrigger:{
        trigger:"#colon1",
        scroller:"body",
        // markers:true,
        start:"top 55%",
        end:"top 45%",
        scrub:4
    }
})
gsap.from("#page4 h1",{
    y:50,
    scrollTrigger:{
        trigger:"#page4 h1",
        scroller:"body",
        // markers:true,
        start:"top 75%",
        end:"top 70%",
        scrub:3
}
})