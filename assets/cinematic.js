document.addEventListener('click',event=>{const target=event.target.closest?.('[data-contact]');if(!target)return;event.preventDefault();event.stopPropagation();document.querySelector('#mobile-nav')?.setAttribute('hidden','');document.body.classList.remove('locked');window.dispatchEvent(new CustomEvent('dolgov:request',{detail:{topic:target.dataset.contact,trigger:target}}));},true);
const cinematicReduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const cinematicHeader=document.querySelector('.home-page .header');
const desktopLayout = matchMedia('(min-width: 761px)');
if (cinematicHeader) {
  const updateHeader = () => cinematicHeader.classList.toggle('is-scrolled', desktopLayout.matches && scrollY > 250);
  addEventListener('scroll', updateHeader, { passive: true });
  desktopLayout.addEventListener('change', updateHeader);
  updateHeader();
}
if(window.gsap&&window.ScrollTrigger&&!cinematicReduce){
 const productionCards=[...document.querySelectorAll('.production-card')];
 gsap.matchMedia().add('(min-width: 761px)', () => productionCards.forEach((card,i)=>{const next=productionCards[i+1];if(next){gsap.to(card,{scale:.94,'--dim':.3,ease:'none',scrollTrigger:{trigger:next,start:'top bottom',end:'top 140px',scrub:true}});}const media=card.querySelector('.production-media img');gsap.fromTo(media,{scale:1.13,yPercent:5},{scale:1,yPercent:-2,ease:'none',scrollTrigger:{trigger:card,start:'top bottom',end:'bottom top',scrub:true}});}));
 const scanner=document.querySelector('.factory-scanner');if(scanner){gsap.fromTo('.factory-scanline',{y:0},{y:()=>scanner.clientHeight,ease:'none',scrollTrigger:{trigger:scanner,start:'top 85%',end:'bottom 10%',scrub:.6}});gsap.fromTo(scanner.querySelector('img'),{scale:1.12},{scale:1,ease:'none',scrollTrigger:{trigger:scanner,start:'top bottom',end:'bottom top',scrub:true}});}
}
const factoryStages=[{step:'Сбор яйца',title:'ДВИЖЕНИЕ<br>БЕЗ ПАУЗ.',text:'Автоматизированная производственная цепочка ведёт яйцо к сортировке и упаковке.',image:'production-egg-conveyor',alt:'Крупный план конвейера яиц'},{step:'Сортировка',title:'ТЕХНИКА ВИДИТ<br>КАЖДУЮ ДЕТАЛЬ.',text:'В материалах фабрики описана автоматическая линия MOBA Omnia XF 330: взвешивание и распределение яйца по категориям.',image:'production-egg-sorting',alt:'Автоматическая линия сортировки яиц'},{step:'Упаковка',title:'ПОДГОТОВЛЕНО<br>К ПОСТАВКЕ.',text:'Фасовка завершает производственный этап. Формат упаковки, категорию и объём партии согласовывают с отделом продаж.',image:'production-egg-packing',alt:'Фасовка и упаковка яиц на птицефабрике'}];
document.querySelectorAll('[data-factory-step]').forEach(button=>button.addEventListener('click',()=>{const index=Number(button.dataset.factoryStep),stage=factoryStages[index],panel=document.querySelector('.factory-detail-panel'),image=document.querySelector('.factory-scanner>img');if(!panel||!image)return;panel.querySelector('.detail-step').textContent=stage.step;panel.querySelector('h3').innerHTML=stage.title;panel.querySelector('p').textContent=stage.text;image.src='/dolgovgroup-agro-concept/assets/'+stage.image+'.webp';image.alt=stage.alt;const inspect=document.querySelector('.factory-scanner [data-photo-index]');if(inspect){inspect.dataset.photoIndex=String([5,1,6][index]);inspect.setAttribute('aria-label','Рассмотреть фото: '+stage.alt);}document.querySelectorAll('[data-factory-step]').forEach(el=>{const active=el.dataset.factoryStep===String(index);el.classList.toggle('active',active);el.classList.toggle('is-active',active);el.setAttribute('aria-pressed',String(active));});if(window.gsap&&!cinematicReduce)gsap.fromTo(panel,{opacity:.4,y:12},{opacity:1,y:0,duration:.45});}));
if ('serviceWorker' in navigator && window.isSecureContext) {
  addEventListener('load', () => {
    // The new worker takes over in the background. The current view and form stay open.
    navigator.serviceWorker.register('/dolgovgroup-agro-concept/sw.js', {scope:'/dolgovgroup-agro-concept/', updateViaCache:'none'})
      .catch(error => console.warn('Offline registration unavailable:', error.message));
  });
}
let installPrompt;addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event;document.querySelectorAll('[data-install]').forEach(button=>button.hidden=false);});document.querySelectorAll('[data-install]').forEach(button=>button.addEventListener('click',async()=>{if(!installPrompt)return;await installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;button.hidden=true;}));
