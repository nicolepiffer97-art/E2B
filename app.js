/* Buildless, offline-first concept. No external requests or personal-data storage. */
const technologies = {
  "solar": {
    "name": "Fotovoltaico",
    "category": "Produzione rinnovabile",
    "title": "Dalla luce,\nenergia a costo certo.",
    "description": "Su tetto o a terra, dalle centinaia di kW alle grandi centrali. Progettiamo per massimizzare la produzione e contenere il costo dell’energia lungo la vita dell’impianto.",
    "detail": "La selezione dei componenti e gli obiettivi di rendimento si definiscono in progetto e a contratto.",
    "connection": "Autoconsumo per ridurre la bolletta o vendita dell’energia con un PPA di lungo periodo.",
    "cta": "Parliamo di fotovoltaico",
    "interest": "Fotovoltaico",
    "keywords": []
  },
  "wind": {
    "name": "Eolico",
    "category": "Produzione rinnovabile",
    "title": "Il vento diventa\nrendita.",
    "description": "Integriamo impianti eolici con rete e accumulo, con un solo interlocutore dal sito alla connessione.",
    "detail": "Il vento può produrre anche nelle ore in cui il fotovoltaico non è attivo.",
    "connection": "Una fonte complementare al solare: più energia rinnovabile e più ore coperte.",
    "cta": "Parliamo di eolico",
    "interest": "Eolico",
    "keywords": []
  },
  "bess": {
    "name": "BESS",
    "category": "Accumulo energetico",
    "title": "L’energia, quando\nvale di più.",
    "description": "I sistemi a batteria (BESS) accumulano energia per usarla o venderla quando vale di più, gestire i picchi e valutare l’accesso ai servizi di rete.",
    "detail": "Dimensioniamo potenza e capacità sui consumi e sul modello di esercizio.",
    "connection": "Più autoconsumo, meno esposizione ai picchi di prezzo e possibili nuovi ricavi dai servizi di rete.",
    "cta": "Parliamo di accumulo",
    "interest": "BESS / Accumulo",
    "keywords": []
  },
  "bio": {
    "name": "Biometano",
    "category": "Trasformazione energetica",
    "title": "Dagli scarti,\nnuovo valore.",
    "description": "Trasformiamo residui agricoli e organici in gas rinnovabile. Una regia unica segue processo, impianto e gestione.",
    "detail": "La disponibilità dei residui e gli impieghi del gas guidano il dimensionamento.",
    "connection": "Uno scarto può generare energia e ricavi, secondo i volumi disponibili e il mercato di vendita.",
    "cta": "Parliamo di biometano",
    "interest": "Biometano",
    "keywords": []
  },
  "hydrogen": {
    "name": "Idrogeno",
    "category": "Prospettive energetiche",
    "title": "Idrogeno verde: la\nprossima frontiera.",
    "description": "Con partner selezionati esploriamo il ruolo dell’idrogeno verde nei sistemi energetici e negli usi industriali.",
    "detail": "Valutiamo dove si può integrare con rinnovabili, impianti e consumi, per farci trovare pronti quando la tecnologia sarà matura.",
    "connection": "Capire dove l’idrogeno può avere senso prima di scegliere una soluzione.",
    "cta": "Parliamo di idrogeno",
    "interest": "Idrogeno — approfondimento",
    "keywords": []
  },
  "digital": {
    "name": "Data center",
    "category": "Integrazione energetica del digitale",
    "title": "Il digitale corre\nsull’energia.",
    "description": "Progettiamo rinnovabili, accumulo e connessioni sui requisiti di continuità del data center. Valutiamo PPA dedicati e, dove pertinente, l’opzione della tokenizzazione.",
    "detail": "L’obiettivo è rendere verificabile l’origine dell’energia e valutare nuovi modi per partecipare all’investimento.",
    "connection": "Più energia rinnovabile a costi prevedibili, con la continuità del sito al centro del progetto.",
    "cta": "Parliamo di integrazione",
    "interest": "Integrazione energetica data center",
    "keywords": []
  },
  "hub": {
    "name": "E2B",
    "category": "Regia di progetto",
    "title": "E2B, il centro del sistema.",
    "description": "Un solo interlocutore per progettare, costruire, gestire e portare l’energia sul mercato.",
    "detail": "Colleghiamo tecnologie e fabbisogni per scegliere come produrre, usare o vendere l’energia.",
    "connection": "Scelte coordinate su costi, rendimento e continuità, dalla progettazione alla gestione.",
    "cta": "Parliamo del tuo progetto",
    "interest": "Sistema multi-tecnologia",
    "keywords": []
  }
};
const phases={
  "design": {
    "title": "Progettiamo per il rendimento.",
    "copy": "Ogni scelta tecnica parte da una domanda: quanto valore può generare? Confrontiamo le configurazioni, stimiamo produzione e costi e ottimizziamo il costo dell’energia prima del cantiere.",
    "outputs": [
      "Confronto fra soluzioni e stima della produzione.",
      "Dimensionamento di generazione, accumulo e connessioni.",
      "Requisiti per costruzione e gestione."
    ],
    "form": "Progettazione"
  },
  "build": {
    "title": "Costruiamo con ingegneria interna e filiera diretta.",
    "copy": "L’esperienza del team e le risorse interne ci aiutano a coordinare i cantieri, contenere i costi e decidere in fretta. La filiera diretta dal gruppo in Cina accorcia la catena delle forniture. Seguiamo installazione, collaudo e messa in servizio.",
    "outputs": [
      "Cina → cantiere: forniture dirette, dogana e adempimenti CBAM.",
      "Selezione dei componenti e valutazione dei requisiti Tier 1.",
      "Collaudo, messa in servizio e passaggio alla gestione."
    ],
    "form": "Costruzione"
  },
  "operate": {
    "title": "Gestiamo per far rendere l’impianto.",
    "copy": "Monitoriamo produzione, accumulo e consumi, programmiamo la manutenzione e ottimizziamo l’impianto sui dati reali. Il Performance Ratio (PR) traduce gli obiettivi di rendimento in un parametro da definire a contratto.",
    "outputs": [
      "Monitoraggio delle prestazioni.",
      "Manutenzione e ottimizzazione sui dati di esercizio.",
      "Soglia di PR garantito da confermare a contratto."
    ],
    "form": "Conduzione"
  }
};
if(window.E2BLocale){
  Object.entries(window.E2BLocale.technologies).forEach(([key,copy])=>Object.assign(technologies[key],copy));
  Object.entries(window.E2BLocale.phases).forEach(([key,copy])=>Object.assign(phases[key],copy));
}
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
const mobileCards = matchMedia('(max-width:600px)');
const explorer = $('.system-explorer');
const technologyPanel = $('#technology-panel');
const technologyTrack = $('#technology-cards');
const methodPanel = $('#method-panel');
const methodTrack = $('.method-panel-stack');
const methodLayout = $('.method-layout');
const methodTitle = $('#method-title');
const desktopMethod = matchMedia('(min-width:961px)');
const technologyKeys = Object.keys(technologies);
const technologyPrevious = $('.tech-previous');
const technologyNext = $('.tech-next');

function setActiveCard(track, key, scroll) {
  for (const card of track.querySelectorAll('[data-card-key]')) {
    const active = mobileCards.matches && card.dataset.cardKey === key;
    card.inert = !active;
    card.setAttribute('aria-hidden', String(!active));
    if (active && scroll) {
      const offset = card.getBoundingClientRect().left - track.getBoundingClientRect().left;
      if (Math.abs(offset) > 1) track.scrollTo({left: track.scrollLeft + offset, behavior: 'instant'});
    }
  }
}

function listenForSwipe(track, select) {
  const cards = [...track.querySelectorAll('[data-card-key]')];
  function selectVisibleCard() {
    if (!mobileCards.matches) return;
    const left = track.getBoundingClientRect().left;
    const distance = card => Math.abs(card.getBoundingClientRect().left - left);
    const closest = cards.reduce((best, card) => distance(card) < distance(best) ? card : best);
    select(closest.dataset.cardKey, {scroll: false});
  }
  if ('onscrollend' in track) {
    track.addEventListener('scrollend', selectVisibleCard);
  } else {
    let scrollTimer;
    track.addEventListener('scroll', () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(selectVisibleCard, 100);
    }, {passive: true});
  }
}

function renderTechnology(panel, key, prefix = '') {
  const data = technologies[key];
  const field = name => panel.querySelector(`#${prefix}tech-${name}`);
  const icon = field('icon');
  field('category').textContent = data.category;
  icon.style.visibility = key === 'hub' ? 'hidden' : '';
  icon.querySelector('use').setAttribute('href', `#energy-icon-${key}`);
  multiline(field('title'), data.title);
  for (const part of ['description', 'detail', 'connection']) {
    emphasize(field(part), data[part], data.keywords);
  }
  const action = field('cta');
  action.querySelector('.tech-cta-text').textContent = data.cta;
  action.dataset.interest = data.interest;
}

function selectTechnology(key, {scroll = true} = {}) {
  const data = technologies[key];
  if (!data) return;
  technologyPanel.setAttribute('aria-labelledby', `node-${key}`);
  renderTechnology(technologyPanel, key);
  explorer.dataset.active = key;
  setActiveCard(technologyTrack, key, scroll);
  const index = technologyKeys.indexOf(key);
  $('.tech-current').textContent = `${data.name} · ${index + 1} / ${technologyKeys.length}`;
  technologyPrevious.disabled = index === 0;
  technologyNext.disabled = index === technologyKeys.length - 1;
  $('#map-selection').textContent=`${window.E2BLocale?.selectedLabel??'Selezionato'}: ${data.name}`;
  $('#node-hub').setAttribute('aria-pressed',String(key==='hub'));
  $$('[data-node]').forEach(node=>{const selected=node.dataset.node===key;node.classList.toggle('active',selected);node.setAttribute('aria-pressed',String(selected));});
  $$('[data-platform]').forEach(platform=>platform.classList.toggle('active',platform.dataset.platform===key));
  $$('[data-route]').forEach(route=>route.classList.toggle('active',route.dataset.route===key));
}
function renderMethodCopy(data, heading, copy, outputs){
  heading.textContent=data.title;copy.textContent=data.copy;
  outputs.replaceChildren(...data.outputs.map(text=>{const item=document.createElement('li');item.textContent=text;return item;}));
}
function selectMethod(key, {focus = false, scroll = true} = {}) {
  const data = phases[key];
  if (!data) return;
  $$('.method-tabs [role="tab"]').forEach(button => {
    const selected = button.dataset.method === key;
    button.setAttribute('aria-selected', String(selected));
    button.tabIndex = selected ? 0 : -1;
    if (selected && focus) button.focus();
  });
  methodPanel.setAttribute('aria-labelledby', `method-${key}`);
  methodPanel.dataset.stage = key;
  renderMethodCopy(data, $('#method-heading'), $('#method-copy'), $('#method-outputs'));
  setActiveCard(methodTrack, key, scroll);
}

function buildMobileCards() {
  for (const key of technologyKeys) {
    const prefix = `card-${key}-`;
    const card = technologyPanel.cloneNode(true);
    card.id = `${prefix}technology`;
    card.dataset.cardKey = key;
    card.setAttribute('aria-labelledby', `${prefix}tech-title`);
    card.querySelectorAll('[id]').forEach(node => { node.id = prefix + node.id; });
    card.querySelector('[mask]').setAttribute('mask', `url(#${prefix}tech-watermark-shape)`);
    renderTechnology(card, key, prefix);
    technologyTrack.append(card);
  }
  // The same cards reserve space in the desktop grid and become slides on mobile.
  for (const [key, data] of Object.entries(phases)) {
    const card = methodPanel.cloneNode(true);
    renderMethodCopy(data, card.querySelector('#method-heading'), card.querySelector('#method-copy'), card.querySelector('#method-outputs'));
    card.id = `method-card-${key}`;
    card.setAttribute('aria-labelledby', `method-${key}`);
    card.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'));
    card.classList.add('method-size-sample');
    card.dataset.cardKey = key;
    card.dataset.stage = key;
    methodTrack.append(card);
  }
  $('.tech-details').dataset.swipeReady = '';
  methodLayout.dataset.swipeReady = '';
  listenForSwipe(technologyTrack, selectTechnology);
  listenForSwipe(methodTrack, selectMethod);
}

function alignDesktopMethod() {
  if (!desktopMethod.matches) return;
  methodLayout.dataset.desktopAligned = '';
  const previous = parseFloat(methodLayout.style.getPropertyValue('--method-clearance')) || 0;
  const diamonds = [...methodPanel.querySelectorAll('.method-diagram span')].map(node => node.getBoundingClientRect());
  const top = Math.min(...diamonds.map(box => box.top)) - previous;
  const left = Math.min(...diamonds.map(box => box.left));
  const right = Math.max(...diamonds.map(box => box.right));
  const gap = 12;
  const range = document.createRange();
  const walker = document.createTreeWalker(methodTitle, NodeFilter.SHOW_TEXT);
  let clearance = 0;
  // Preserve the original alignment when no line extends into the diagram's column.
  while (walker.nextNode()) {
    range.selectNodeContents(walker.currentNode);
    for (const line of range.getClientRects()) {
      if (line.right + gap > left && line.left < right + gap) {
        clearance = Math.max(clearance, Math.ceil(line.bottom + gap - top));
      }
    }
  }
  if (clearance !== previous) methodLayout.style.setProperty('--method-clearance', clearance + 'px');
}

function syncMobileCards() {
  const mobile = mobileCards.matches;
  $('.method-tabs').setAttribute('aria-orientation', mobile ? 'horizontal' : 'vertical');
  $$('.method-tabs [data-method]').forEach(tab => {
    tab.setAttribute('aria-controls', mobile ? `method-card-${tab.dataset.method}` : 'method-panel');
  });
  $$('.ecosystem [aria-controls]').forEach(node => node.setAttribute('aria-controls', mobile ? 'technology-cards' : 'technology-panel'));
  selectTechnology(explorer.dataset.active);
  selectMethod(methodPanel.dataset.stage || 'design');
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

function layoutEnergyMap(){
  if(window.E2BEcosystem){window.E2BEcosystem.layout(mobileCards.matches);return;}
  const compact=mobileCards.matches;
  const positions=compact?{solar:[90,72],wind:[280,72],bess:[470,72],bio:[90,348],hydrogen:[280,348],digital:[470,348]}:{solar:[155,100],wind:[410,100],bess:[665,100],bio:[155,380],hydrogen:[410,380],digital:[665,380]};
  const center=compact?[280,210]:[410,240];
  $('.ecosystem').setAttribute('viewBox',compact?'0 0 560 460':'0 0 820 500');
  $('.map-grid').setAttribute('width',compact?'560':'820');$('.map-grid').setAttribute('height',compact?'460':'500');
  $('.central-node').setAttribute('transform',`translate(${center[0]} ${center[1]})`);$$('.node-label').forEach(label=>label.setAttribute('y',compact?'94':'92'));
  $$('[data-node]').forEach(node=>{const [x,y]=positions[node.dataset.node];node.setAttribute('transform',`translate(${x} ${y})`);});
  $$('[data-route]').forEach(route=>{const [x,y]=positions[route.dataset.route];route.setAttribute('d',`M${x} ${y} ${center[0]} ${center[1]}`);});
}
mobileCards.addEventListener('change', layoutEnergyMap);
layoutEnergyMap();
const energyMap=$('.ecosystem');
energyMap.addEventListener('click',event=>{
  const node=event.target.closest('[data-node]');
  if(node&&energyMap.contains(node))selectTechnology(node.dataset.node);
});
$$('[data-node]').forEach(node=>{
  node.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();selectTechnology(node.dataset.node);}});
  const preview=(active)=>{
    $("[data-platform='" + node.dataset.node + "']")?.classList.toggle('hovered',active);
    $$('[data-route]').filter(route=>route.dataset.route===node.dataset.node).forEach(route=>route.classList.toggle('hovered',active));
  };
  node.addEventListener('pointerenter',()=>preview(true));node.addEventListener('pointerleave',()=>preview(false));
  node.addEventListener('focus',()=>preview(true));node.addEventListener('blur',()=>preview(false));
});
const hubButton=$('#node-hub');
hubButton.addEventListener('click',()=>selectTechnology('hub'));
hubButton.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();selectTechnology('hub');}});
buildMobileCards();
const restoredTechnology = document.documentElement.dataset.restoredTechnology;
if (Object.hasOwn(technologies, restoredTechnology)) explorer.dataset.active = restoredTechnology;
delete document.documentElement.dataset.restoredTechnology;
syncMobileCards();
mobileCards.addEventListener('change', syncMobileCards);
desktopMethod.addEventListener('change', alignDesktopMethod);
if ('ResizeObserver' in window) {
  const titleObserver = new ResizeObserver(alignDesktopMethod);
  titleObserver.observe(methodTitle);
  titleObserver.observe(methodPanel.querySelector('.method-diagram'));
}
document.fonts?.ready.then(alignDesktopMethod);
alignDesktopMethod();
for (const [button, step] of [[technologyPrevious, -1], [technologyNext, 1]]) {
  button.addEventListener('click', () => selectTechnology(technologyKeys[technologyKeys.indexOf(explorer.dataset.active) + step]));
}
$$('[data-select]').forEach(link=>link.addEventListener('click',()=>selectTechnology(link.dataset.select)));
$('.tech-details').addEventListener('click', event => {
  const action = event.target.closest('a[data-interest]');
  if (action) $('#interest').value = action.dataset.interest;
});
const menuButton=$('.menu-toggle'),navigation=$('#navigation'),siteMenu=$('#site-menu');
const openMenuLabel=menuButton.getAttribute('aria-label');
const closeMenuLabel=document.documentElement.lang==='it'?'Chiudi menu':'Close menu';
siteMenu.addEventListener('toggle',event=>{
  const isOpen=event.newState==='open';
  menuButton.setAttribute('aria-expanded',String(isOpen));
  menuButton.setAttribute('aria-label',isOpen?closeMenuLabel:openMenuLabel);
});
navigation.addEventListener('click',event=>{
  const link=event.target.closest('a');
  if(!link||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  siteMenu.hidePopover();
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

// Count up once when a stats strip comes into view. Render final values
// without JS or when the visitor prefers reduced motion.
(() => {
  if (!('IntersectionObserver' in window)) return;
  const format = new Intl.NumberFormat(document.documentElement.lang === 'en' ? 'en-GB' : 'it-IT');
  const visibleShare = .6;
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.intersectionRatio < visibleShare) return;
    const counter = entry.target;
    observer.unobserve(counter);
    if (reduceMotion.matches) return;
    const value = Number(counter.dataset.count);
    const duration = 1150;
    let start;
    const frame = timestamp => {
      start ??= timestamp;
      const progress = reduceMotion.matches ? 1 : Math.min(1, (timestamp - start) / duration);
      const ease = 1 - (1 - progress) ** 2.4;
      counter.textContent = format.format(Math.round(value * ease));
      if (progress < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }), { threshold: visibleShare });
  document.querySelectorAll('.review-stat-grid [data-count]').forEach(counter => observer.observe(counter));
})();
