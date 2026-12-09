/* Section reveals, parallax and method navigation. Energy ribbons live in energy-flow.js. */
(() => {
  'use strict';
  const main = document.querySelector('#contenuto');
  if (!main) return;
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const sections = [...main.querySelectorAll(':scope > section')];
  const cards = [...document.querySelectorAll('.world-card')];
  const images = cards.map(card => card.querySelector('.world-art img'));
  let bounds = [], imageBounds = [], origin = 0, viewHeight = 0;
  let frame = 0, resizeFrame = 0, visible = !document.hidden;
  let heroBounds, lastFocus = null;
  const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
  const still = () => media.matches;
  const box = el => {const r = el.getBoundingClientRect(); return {x:r.left,y:r.top + scrollY - origin,w:r.width,h:r.height,b:r.bottom + scrollY - origin};};
  const fmt = v => Math.round(v * 10) / 10;
  function measure() {
    origin = main.getBoundingClientRect().top + scrollY;
    viewHeight = innerHeight;
    heroBounds = box(document.querySelector('.hero'));
    bounds = [...sections,...cards].map(el => ({el,...box(el)}));
    imageBounds = cards.map(box);
    requestFrame();
  }
  function render() {
    frame=0;if(!visible)return;
    const y=scrollY-origin,focusY=y+viewHeight*.59;
    let focusSection = sections[0];
    for(const bound of bounds){
      const active=focusY>=bound.y-60 && focusY<bound.b;
      bound.el.classList.toggle('energy-focus',active);
      if(active && sections.includes(bound.el))focusSection=bound.el;
    }
    if(focusSection!==lastFocus){main.dataset.energyFocus=focusSection.id || 'territori';lastFocus=focusSection;}
    if(!still()){
      const heroProgress=clamp(y/heroBounds.h);
      main.style.setProperty('--hero-drift',`${fmt(heroProgress*65)}px`);
      main.style.setProperty('--copy-drift',`${fmt(heroProgress*22)}px`);
      imageBounds.forEach((b,i)=>{
        if(b.b>y && b.y<y+viewHeight){
          const drift=clamp((y+viewHeight*.5-b.y-b.h*.5)/viewHeight,-1,1)*(innerWidth<600?9:22);
          images[i].style.setProperty('--image-drift',`${fmt(drift)}px`);
        }
      });
    }
  }
  function requestFrame(){if(!frame && visible)frame=requestAnimationFrame(render);}
  function scheduleMeasure(){if(!resizeFrame)resizeFrame=requestAnimationFrame(()=>{resizeFrame=0;measure();});}
  function syncPreference(){
    document.body.classList.toggle('motion-paused',still());
    scheduleMeasure();
  }
  media.addEventListener('change',syncPreference);
  window.addEventListener('scroll',()=>{if(!still())requestFrame();},{passive:true});
  window.addEventListener('resize',scheduleMeasure,{passive:true});
  window.addEventListener('pageshow',scheduleMeasure);
  document.addEventListener('visibilitychange',()=>{visible=!document.hidden;if(visible)requestFrame();else if(frame){cancelAnimationFrame(frame);frame=0;}});
  // Font loading, responsive reflow, tabs and the local brief can all change path anchors.
  if('ResizeObserver' in window){
    const observer=new ResizeObserver(scheduleMeasure);
    [main,...sections,...cards,document.querySelector('.brief-form')].forEach(el=>observer.observe(el));
  }
  document.fonts?.ready.then(scheduleMeasure);
  syncPreference();
})();
