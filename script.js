(function(){
  // Título: cada letra cae como un sello
  var t=document.getElementById('title'),n=0;
  t.innerHTML=t.textContent.split(' ').map(function(w){
    return '<span class="w">'+[].map.call(w,function(c){return '<span style="--i:'+(n++)+'" aria-hidden="true">'+c+'</span>'}).join('')+'</span>'}).join(' ');
  // Progreso y atenuado de la imagen al bajar
  var bar=document.getElementById('bar'),bg=document.getElementById('bg'),tk=false,base=innerWidth>700?1:.7,
      reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,band=document.querySelector('.band'),hp=document.querySelector('.hero p'),last=0,sk;
  function up(){var m=document.documentElement.scrollHeight-innerHeight;
    bar.style.transform='scaleX('+(m>0?scrollY/m:0)+')';
    bg.style.opacity=Math.max(.18,base*(1-scrollY/(innerHeight*.9)));
    if(!reduce){
      // paralaje: la imagen sube más lento y el título se hunde y se desvanece
      bg.style.transform='translate3d(0,'+(-Math.min(scrollY*.06,60))+'px,0) scale(1.08)';
      var f=Math.max(0,1-scrollY/(innerHeight*.7));
      t.style.transform='translateY('+scrollY*.28+'px)';t.style.opacity=f;
      hp.style.transform='translateY('+scrollY*.16+'px)';hp.style.opacity=f;
      // la banda roja se deforma con la velocidad del scroll
      var v=scrollY-last;last=scrollY;
      band.style.transform='rotate(-2deg) scale(1.04) skewX('+Math.max(-10,Math.min(10,v*.35))+'deg)';
      clearTimeout(sk);sk=setTimeout(function(){band.style.transform=''},120)}
    tk=false}
  addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(up)}},{passive:true});up();
  // Revelado al hacer scroll
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
  document.querySelectorAll('.rise').forEach(function(el){io.observe(el)});
  // Acordeón de proyectos
  document.querySelectorAll('.work button').forEach(function(b){b.addEventListener('click',function(){
    b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true')})});
})();
