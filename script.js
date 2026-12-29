// Toda la tarjeta de servicio abre WhatsApp (por si algo tapa el botón)
document.querySelectorAll(".services .card").forEach(card=>{
  const btn=card.querySelector(".service-btn")
  if(!btn) return
  card.addEventListener("click",e=>{
    if(e.target.closest("a")) return
    window.open(btn.href,"_blank","noopener")
  })
})

if (window.gsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger)


const cursor=document.querySelector(".cursor")

document.addEventListener("mousemove",e=>{
cursor.style.left=e.clientX+"px"
cursor.style.top=e.clientY+"px"
})

window.addEventListener("scroll",()=>{
document.querySelector(".main-header")
.classList.toggle("scrolled",window.scrollY>60)
})

tsParticles.load("particles",{
fullScreen:{enable:false},
detectRetina:true,
particles:{
number:{value:60},
color:{value:"#a855f7"},
links:{enable:true,color:"#7e22ce"},
move:{enable:true,speed:1},
size:{value:2}
}
})

gsap.from(".hero h1",{y:80,opacity:0,duration:1.4})

gsap.utils.toArray(".card, .project, .price-card").forEach(el=>{
gsap.from(el,{
scrollTrigger:{
trigger:el,
start:"top 85%"
},
y:60,
opacity:0,
duration:1
})
})
