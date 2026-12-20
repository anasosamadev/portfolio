const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
},{threshold:.15, rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// subtle parallax on the hero plate
const plate = document.querySelector('.hero-plate');
if(plate && window.matchMedia('(min-width:981px)').matches){
  window.addEventListener('scroll',()=>{
    const y = Math.min(window.scrollY, 700);
    plate.style.transform = `translateY(${y * -0.045}px)`;
  },{passive:true});
}
