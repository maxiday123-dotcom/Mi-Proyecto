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

if (window.tsParticles) tsParticles.load("particles",{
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

if (window.gsap) gsap.from(".hero h1",{y:80,opacity:0,duration:1.4})

if (window.gsap) gsap.utils.toArray(".card, .project, .price-card").forEach(el=>{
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


// ---- Demos en vivo: filtro por rubro ----
document.querySelectorAll(".demo-filters .chip").forEach(chip=>{
  chip.addEventListener("click",()=>{
    document.querySelectorAll(".demo-filters .chip").forEach(c=>c.classList.remove("active"))
    chip.classList.add("active")
    const f=chip.dataset.filter
    document.querySelectorAll(".demo-card").forEach(card=>{
      card.classList.toggle("oculto", f!=="todas" && card.dataset.rubro!==f)
    })
  })
})

// ---- Estimá tu presupuesto ----
// Los precios (estimados) se leen de los value de cada opción en index.html, sección #presupuesto.
;(function(){
  const form=document.getElementById("estimador")
  if(!form) return
  const pesos=n=>"$"+n.toLocaleString("es-AR")
  const WA="5491140304782"
  function actualizar(){
    const plan=form.querySelector('input[name="plan"]:checked')
    const extras=[...form.querySelectorAll('input[name="extra"]:checked')]
    const mensual=form.querySelector('input[name="mensual"]:checked')
    let total=Number(plan.value)
    extras.forEach(e=>total+=Number(e.value))
    document.getElementById("est-total").textContent=pesos(total)
    const m=document.getElementById("est-mensual")
    m.hidden=!mensual
    if(mensual) m.textContent="+ "+pesos(Number(mensual.value))+" por mes de SEO"
    let txt="Hola Maxi, vi tu página y armé un presupuesto estimado:\n"
    txt+="- Plan: "+plan.dataset.nombre+" ("+pesos(Number(plan.value))+")\n"
    extras.forEach(e=>txt+="- "+e.dataset.nombre+" (+"+pesos(Number(e.value))+")\n")
    txt+="Total estimado: "+pesos(total)+"\n"
    if(mensual) txt+="+ SEO mensual: "+pesos(Number(mensual.value))+" por mes\n"
    txt+="¿Lo charlamos?"
    document.getElementById("est-wa").href="https://wa.me/"+WA+"?text="+encodeURIComponent(txt)
  }
  form.addEventListener("change",actualizar)
  actualizar()
})()
