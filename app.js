/* Buildless, offline-first concept. No external requests or personal-data storage. */
const technologies = {
  "solar": {
    "name": "Fotovoltaico",
    "category": "Produzione rinnovabile",
    "title": "Dalla luce,\nenergia per il sito.",
    "description": "Progettiamo impianti su tetto e a terra per produrre energia vicino a dove serve.",
    "detail": "Dimensioniamo l’impianto a partire dai consumi, dallo spazio disponibile e dalle possibilità di accumulo.",
    "connection": "Usare più energia autoprodotta può ridurre i prelievi dalla rete.",
    "cta": "Parliamo di fotovoltaico",
    "interest": "Fotovoltaico",
    "keywords": []
  },
  "wind": {
    "name": "Eolico",
    "category": "Produzione rinnovabile",
    "title": "Il vento diventa\nenergia utile.",
    "description": "Integriamo produzione eolica, rete e accumulo. Seguiamo il progetto dalle caratteristiche del sito alla connessione.",
    "detail": "Il vento può produrre anche nelle ore in cui il fotovoltaico non è attivo.",
    "connection": "Una fonte complementare al solare, per coprire più ore di consumo con energia rinnovabile.",
    "cta": "Parliamo di eolico",
    "interest": "Eolico",
    "keywords": []
  },
  "bess": {
    "name": "BESS",
    "category": "Accumulo energetico",
    "title": "L’energia, quando\nserve di più.",
    "description": "I sistemi a batteria (BESS) accumulano energia per renderla disponibile quando i consumi salgono o quando la produzione rinnovabile scende.",
    "detail": "Dimensioniamo potenza e capacità in base al profilo del sito e alle esigenze di esercizio.",
    "connection": "Più autoconsumo e più flessibilità nella gestione dei picchi.",
    "cta": "Parliamo di accumulo",
    "interest": "BESS / Accumulo",
    "keywords": []
  },
  "bio": {
    "name": "Biometano",
    "category": "Trasformazione energetica",
    "title": "Dagli scarti,\nnuovo valore.",
    "description": "I residui agricoli e organici possono diventare gas rinnovabile. Seguiamo processo, impianto e collegamenti come parti di un unico progetto.",
    "detail": "La disponibilità delle materie prime e gli utilizzi del gas guidano il dimensionamento.",
    "connection": "Da residuo da gestire a risorsa energetica.",
    "cta": "Parliamo di biometano",
    "interest": "Biometano",
    "keywords": []
  },
  "hydrogen": {
    "name": "Idrogeno",
    "category": "Prospettive energetiche",
    "title": "Idrogeno verde: una\nprospettiva da esplorare.",
    "description": "Esploriamo il ruolo dell’idrogeno verde nei sistemi energetici e negli usi industriali.",
    "detail": "Valutiamo dove si può integrare con produzione rinnovabile, impianti e consumi.",
    "connection": "Capire dove l’idrogeno può avere senso, prima di scegliere una soluzione.",
    "cta": "Parliamo di idrogeno",
    "interest": "Idrogeno — approfondimento",
    "keywords": []
  },
  "digital": {
    "name": "Data center",
    "category": "Integrazione energetica del digitale",
    "title": "Energia rinnovabile\nper i data center.",
    "description": "Progettiamo rinnovabili, accumulo e connessioni a partire dai requisiti di continuità dell’infrastruttura digitale.",
    "detail": "Il sistema energetico si dimensiona sui consumi e sulle condizioni di esercizio del sito.",
    "connection": "Integrare più rinnovabili senza perdere di vista la continuità di servizio.",
    "cta": "Parliamo di integrazione",
    "interest": "Integrazione energetica data center",
    "keywords": []
  },
  "hub": {
    "name": "E2B",
    "category": "Regia di progetto",
    "title": "E2B, il regista.",
    "description": "Un solo interlocutore per progettare, costruire e gestire un sistema energetico.",
    "detail": "Colleghiamo le tecnologie ai bisogni del sito, dalla prima valutazione alla gestione.",
    "connection": "Scelte coordinate su costi, prestazioni e continuità lungo tutto il progetto.",
    "cta": "Parliamo del tuo progetto",
    "interest": "Sistema multi-tecnologia",
    "keywords": []
  }
};
const phases={
  "design": {
    "title": "Progettiamo per il rendimento.",
    "copy": "Partiamo da consumi, obiettivi e vincoli del sito. Confrontiamo le configurazioni e valutiamo costi e produzione attesa prima di andare in cantiere.",
    "outputs": [
      "Confronto fra le soluzioni e stima della produzione.",
      "Dimensionamento di generazione, accumulo e connessioni.",
      "Requisiti per costruzione e gestione."
    ],
    "form": "Progettazione"
  },
  "build": {
    "title": "Costruiamo e mettiamo in servizio.",
    "copy": "Coordiniamo forniture, cantiere e collegamenti. Seguiamo installazione, collaudo e messa in servizio per accompagnare il passaggio all’esercizio.",
    "outputs": [
      "Coordinamento di forniture e cantiere.",
      "Installazione e collaudo dei sistemi.",
      "Messa in servizio e passaggio alla gestione."
    ],
    "form": "Costruzione"
  },
  "operate": {
    "title": "Gestiamo per mantenere le prestazioni.",
    "copy": "Monitoriamo produzione, accumulo e consumi per individuare scostamenti, programmare la manutenzione e migliorare l’esercizio con i dati reali dell’impianto.",
    "outputs": [
      "Monitoraggio delle prestazioni.",
      "Pianificazione di manutenzione e interventi.",
      "Ottimizzazione basata sui dati di esercizio."
    ],
    "form": "Conduzione"
  }
};
const $=s=>document.querySelector(s);
const $$=s=>Array.from(document.querySelectorAll(s));
function multiline(el,value){el.replaceChildren(...value.split('\n').flatMap((line,i)=>i?[document.createElement('br'),document.createTextNode(line)]:[document.createTextNode(line)]));}
function emphasize(element,text,phrases){
  if(!phrases.length){element.textContent=text;return;}
  const tokens=[...phrases].sort((a,b)=>b.length-a.length);
  const escape=value=>value.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const pattern=new RegExp('('+tokens.map(escape).join('|')+')','giu');
  element.replaceChildren(...text.split(pattern).map((part,index)=>{
    if(index%2===0)return document.createTextNode(part);
    const strong=document.createElement('strong');strong.textContent=part;return strong;
  }));
}
function selectTechnology(key){
  const data=technologies[key];if(!data)return;
  $('#technology-panel').setAttribute('aria-labelledby',`node-${key}`);
  $('#tech-category').textContent=data.category;$('#tech-category').classList.toggle('copy-review',key==='hub'||key==='hydrogen');$('#tech-icon').style.visibility=key==='hub'?'hidden':'';$('#tech-icon use').setAttribute('href',`#energy-icon-${key}`);
  multiline($('#tech-title'),data.title);emphasize($('#tech-description'),data.description,data.keywords);emphasize($('#tech-detail'),data.detail,data.keywords);emphasize($('#tech-connection'),data.connection,data.keywords);
  $('#tech-cta').firstChild.textContent=data.cta+' ';$('#tech-cta').dataset.interest=data.interest;$('#tech-cta').classList.toggle('copy-review',key==='hub');
  $('.system-explorer').dataset.active=key;
  $('#map-selection').textContent=`Selezionato: ${data.name}`;
  $('#node-hub').setAttribute('aria-pressed',String(key==='hub'));
  $$('[data-node]').forEach(node=>{const selected=node.dataset.node===key;node.classList.toggle('active',selected);node.setAttribute('aria-pressed',String(selected));});
  $$('[data-route]').forEach(route=>route.classList.toggle('active',route.dataset.route===key));
}
function selectMethod(key,{focus=false}={}){
  const data=phases[key];if(!data)return;
  $$('.method-tabs [role="tab"]').forEach(button=>{const selected=button.dataset.method===key;button.setAttribute('aria-selected',String(selected));button.tabIndex=selected?0:-1;if(selected&&focus)button.focus();});
  $('#method-panel').setAttribute('aria-labelledby',`method-${key}`);$('#method-panel').dataset.stage=key;
  $('#method-heading').textContent=data.title;$('#method-copy').textContent=data.copy;
  $('#method-outputs').replaceChildren(...data.outputs.map(text=>{const item=document.createElement('li');item.textContent=text;return item;}));
}
function enableTabs(selector,attribute,select){
  const buttons=$$(selector);
  buttons.forEach((button,index)=>{
    button.addEventListener('click',()=>select(button.dataset[attribute]));
    button.addEventListener('keydown',event=>{
      const vertical=button.parentElement.getAttribute('aria-orientation')==='vertical';
      const next=vertical?'ArrowDown':'ArrowRight',previous=vertical?'ArrowUp':'ArrowLeft';
      let target;if(event.key===next)target=(index+1)%buttons.length;else if(event.key===previous)target=(index-1+buttons.length)%buttons.length;else if(event.key==='Home')target=0;else if(event.key==='End')target=buttons.length-1;else return;
      event.preventDefault();select(buttons[target].dataset[attribute],{focus:true});
    });
  });
}
enableTabs('.method-tabs [role="tab"]','method',selectMethod);

const mapLayoutQuery=matchMedia('(max-width:600px)');
function layoutEnergyMap(){
  if(window.E2BEcosystem){window.E2BEcosystem.layout(mapLayoutQuery.matches);return;}
  const compact=mapLayoutQuery.matches;
  const positions=compact?{solar:[90,72],wind:[280,72],bess:[470,72],bio:[90,348],hydrogen:[280,348],digital:[470,348]}:{solar:[155,100],wind:[410,100],bess:[665,100],bio:[155,380],hydrogen:[410,380],digital:[665,380]};
  const center=compact?[280,210]:[410,240];
  $('.ecosystem').setAttribute('viewBox',compact?'0 0 560 460':'0 0 820 500');
  $('.map-grid').setAttribute('width',compact?'560':'820');$('.map-grid').setAttribute('height',compact?'460':'500');
  $('.central-node').setAttribute('transform',`translate(${center[0]} ${center[1]})`);$$('.node-label').forEach(label=>label.setAttribute('y',compact?'94':'92'));
  $$('[data-node]').forEach(node=>{const [x,y]=positions[node.dataset.node];node.setAttribute('transform',`translate(${x} ${y})`);});
  $$('[data-route]').forEach(route=>{const [x,y]=positions[route.dataset.route];route.setAttribute('d',`M${x} ${y} ${center[0]} ${center[1]}`);});
}
mapLayoutQuery.addEventListener('change',layoutEnergyMap);layoutEnergyMap();
const energyMap=$('.ecosystem');
energyMap.addEventListener('click',event=>{
  const node=event.target.closest('[data-node]');
  if(node&&energyMap.contains(node))selectTechnology(node.dataset.node);
});
$$('[data-node]').forEach(node=>{
  node.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();selectTechnology(node.dataset.node);}});
  const preview=(active)=>$$('[data-route]').filter(route=>route.dataset.route===node.dataset.node).forEach(route=>route.classList.toggle('hovered',active));
  node.addEventListener('pointerenter',()=>preview(true));node.addEventListener('pointerleave',()=>preview(false));
  node.addEventListener('focus',()=>preview(true));node.addEventListener('blur',()=>preview(false));
});
const hubButton=$('#node-hub');
hubButton.addEventListener('click',()=>selectTechnology('hub'));
hubButton.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();selectTechnology('hub');}});
selectTechnology('solar');selectMethod('design');
$$('[data-select]').forEach(link=>link.addEventListener('click',()=>selectTechnology(link.dataset.select)));
$('#tech-cta').addEventListener('click',()=>{$('#interest').value=$('#tech-cta').dataset.interest;});
const menuButton=$('.menu-toggle'),navigation=$('#navigation');
function closeMenu(){menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Apri navigazione');navigation.classList.remove('open');}
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Chiudi navigazione':'Apri navigazione');navigation.classList.toggle('open',open);});
navigation.addEventListener('click',event=>{if(event.target.closest('a'))closeMenu();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menuButton.getAttribute('aria-expanded')==='true'){closeMenu();menuButton.focus();}});
document.addEventListener('click',event=>{if(!event.target.closest('.header'))closeMenu();});
const desktopQuery=matchMedia('(min-width:961px)');desktopQuery.addEventListener('change',closeMenu);
let briefText='';
$('#brief-form').addEventListener('submit',event=>{
  event.preventDefault();const form=event.currentTarget;if(!form.reportValidity())return;
  const fields=new FormData(form);const phase=fields.get('phase');
  const context=[['Profilo',fields.get('audience')],['Obiettivo',fields.get('goal')]].filter(([,value])=>value).map(([label,value])=>`${label}: ${value}\n`).join('');
  briefText=`E2B — Brief di progetto\n\n${context}Ambito: ${$('#interest').value}\nFase: ${phase}\n\nPunto di partenza:\n${$('#message').value.trim()}\n\nDocumento preparato localmente dal concept E2B. Nessun invio effettuato.`;
  if(!$('#message').value.trim()){$('#message').setCustomValidity('Descrivi il punto di partenza del progetto.');$('#message').reportValidity();return;}
  $('#brief-summary').textContent=briefText;$('#brief-result').hidden=false;$('#copy-status').textContent='';
  $('#brief-result').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth',block:'nearest'});
});
$('#message').addEventListener('input',()=>$('#message').setCustomValidity(''));
$('#download-brief').addEventListener('click',()=>{if(!briefText)return;const url=URL.createObjectURL(new Blob([briefText],{type:'text/plain;charset=utf-8'}));const link=document.createElement('a');link.href=url;link.download='E2B-Brief-progetto.txt';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);});
$('#copy-brief').addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText(briefText);$('#copy-status').textContent='Testo copiato.';}
  catch{const selection=getSelection(),range=document.createRange();range.selectNodeContents($('#brief-summary'));selection.removeAllRanges();selection.addRange(range);$('#copy-status').textContent='Testo selezionato: usa Ctrl+C o il comando Copia del dispositivo.';}
});
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
if('IntersectionObserver' in window){
  const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove('pending');revealObserver.unobserve(entry.target);}}),{threshold:.08});
  if(!reduceMotion.matches){document.body.classList.add('motion-ready');$$('.reveal').forEach(element=>{element.classList.add('pending');revealObserver.observe(element);});}
}

// Match the fixed header's anchor offset, independently of section heights or scroll direction.
const navItems=$$('#navigation a[href^="#"]').map(link=>({link,section:document.getElementById(link.hash.slice(1))})).filter(item=>item.section);
let navFrame=0,navScrollTimer=0,navTarget=null;
function setCurrentNav(link){
  navItems.forEach(item=>{if(item.link===link)item.link.setAttribute('aria-current','location');else item.link.removeAttribute('aria-current');});
}
function updateCurrentNav(){
  navFrame=0;
  if(navTarget)return;
  const anchorLine=Math.max($('.header').getBoundingClientRect().bottom,parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0)+1;
  let current=null;
  navItems.forEach(item=>{if(item.section.getBoundingClientRect().top<=anchorLine)current=item.link;});
  // Keep the final destination reachable when the last section is shorter than the viewport.
  if(scrollY>0 && Math.ceil(scrollY+innerHeight)>=document.documentElement.scrollHeight)current=navItems[navItems.length-1]?.link;
  setCurrentNav(current);
}
function scheduleCurrentNav(){if(!navFrame)navFrame=requestAnimationFrame(updateCurrentNav);}
function finishNavScroll(){clearTimeout(navScrollTimer);navTarget=null;scheduleCurrentNav();}
document.addEventListener('click',event=>{
  if(event.defaultPrevented || event.button!==0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)return;
  const anchor=event.target.closest('a[href^="#"]');
  const section=anchor && document.getElementById(anchor.hash.slice(1));
  if(!section?.matches('main > section[id]'))return;
  navTarget=section;
  setCurrentNav(navItems.find(item=>item.section===section)?.link);
  // Scroll events extend the lock until native smooth scrolling has settled.
  clearTimeout(navScrollTimer);navScrollTimer=setTimeout(finishNavScroll,180);
});
window.addEventListener('scroll',()=>{
  if(navTarget){clearTimeout(navScrollTimer);navScrollTimer=setTimeout(finishNavScroll,180);}
  scheduleCurrentNav();
},{passive:true});
window.addEventListener('scrollend',finishNavScroll);
window.addEventListener('wheel',finishNavScroll,{passive:true});
window.addEventListener('touchstart',finishNavScroll,{passive:true});
document.addEventListener('keydown',event=>{if(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(event.key))finishNavScroll();});
window.addEventListener('resize',scheduleCurrentNav,{passive:true});
window.addEventListener('pageshow',finishNavScroll);
window.addEventListener('hashchange',scheduleCurrentNav);
if('ResizeObserver' in window){
  const navResizeObserver=new ResizeObserver(scheduleCurrentNav);
  navResizeObserver.observe($('#contenuto'));navResizeObserver.observe($('.header'));
}
document.fonts?.ready.then(scheduleCurrentNav);
scheduleCurrentNav();
