import * as React from 'react';
import {Dialog, DialogContent, DialogTitle, DialogDescription} from './components/ui/dialog';
import {Button} from './components/ui/button';
import {Expand, ChevronLeft, ChevronRight, Plus, Check} from 'lucide-react';

// Original composition inspired by the image-accordion patterns discovered via
// 21st MCP. No gated catalog code is included. Dialog/Button: shadcn/ui (MIT).
export const scenes = [
 {image:'production-harvest-aerial',title:'Земля',subtitle:'Всё начинается с поля',text:'Зерновые и масличные культуры на Калининградской земле. Уборка урожая — начало большого производственного цикла.',href:'/fields/',cta:'Поля и урожай',alt:'Уборка урожая на полях холдинга, вид сверху'},
 {image:'production-egg-sorting',title:'Птицефабрика',subtitle:'Точность в каждой детали',text:'Гурьевск. Автоматическая линия сортировки «Курочкино»: от производственного конвейера к готовой упаковке.',href:'/eggs/',cta:'Как производят яйцо',alt:'Автоматическая линия сортировки яиц на Гурьевской птицефабрике'},
 {image:'production-dairy-processing',title:'Молоко',subtitle:'Технологии полного цикла',text:'Животноводство и переработка соединяются в молочном направлении. Настоящее оборудование, настоящее производство.',href:'/products/#dairy',cta:'Молочное направление',alt:'Оборудование молочного производства холдинга'},
 {image:'production-meat-line',title:'Команда',subtitle:'За продуктом стоят люди',text:'Работа команды на производственной линии. Предприятия холдинга объединяют выращивание, переработку и торговлю.',href:'/about/',cta:'О компании',alt:'Сотрудники на линии мясного производства'},
 {image:'production-elevator-silos',title:'Элеватор',subtitle:'Сохранить каждое зерно',text:'Производственная инфраструктура для хранения и подработки урожая.',href:'/fields/#storage',cta:'Хранение урожая',alt:'Силосы элеваторного хозяйства'},
 {image:'production-egg-conveyor',title:'Сбор яйца',subtitle:'Начало производственной линии',text:'Конвейер яиц на Гурьевской птицефабрике.',href:'/eggs/',cta:'Птицефабрика',alt:'Крупный план конвейера яиц'},
 {image:'production-egg-packing',title:'Упаковка',subtitle:'Подготовка к поставке',text:'Фасовка яйца в лотки на производстве «Курочкино».',href:'/eggs/',cta:'Поставка яиц',alt:'Фасовка яиц в лотки'},
 {image:'production-dairy-packaging',title:'Фасовка молока',subtitle:'Завершающий этап',text:'Линия фасовки молочной продукции холдинга.',href:'/products/#dairy',cta:'Молочная продукция',alt:'Фасовка молочной продукции'},
];

export function openPhoto(index:number,trigger:HTMLElement){
 window.dispatchEvent(new CustomEvent('dolgov:photo',{detail:{index,trigger}}));
}

export function ProductionGallery(){
 const [active,setActive]=React.useState(0);
 const controls=React.useRef<(HTMLButtonElement|null)[]>([]);
 function navigate(event:React.KeyboardEvent,index:number){
  let next:number|undefined;
  if(event.key==='ArrowRight'||event.key==='ArrowDown')next=(index+1)%4;
  if(event.key==='ArrowLeft'||event.key==='ArrowUp')next=(index+3)%4;
  if(event.key==='Home')next=0;if(event.key==='End')next=3;
  if(next!==undefined){event.preventDefault();setActive(next);controls.current[next]?.focus({preventScroll:true});}
 }
 return <section className="atlas-section" aria-labelledby="atlas-title">
  <div className="wrap atlas-heading"><h2 id="atlas-title">ПРОИЗВОДСТВО.<br/>КРУПНЫМ ПЛАНОМ.</h2><p>Откройте направление.<br/>Рассмотрите то, что обычно остаётся за кадром.</p></div>
  <div className="atlas-panels">{scenes.slice(0,4).map((scene,index)=><article key={scene.image} className={`atlas-panel ${active===index?'is-active':''}`}>
   <img src={`/assets/${scene.image}.webp`} alt={scene.alt} loading="lazy" decoding="async"/>
   <button ref={node=>{controls.current[index]=node;}} type="button" className="atlas-tab" aria-expanded={active===index} aria-controls={`atlas-scene-${index}`} onClick={()=>setActive(index)} onKeyDown={e=>navigate(e,index)}><span>{scene.title}</span>{active===index?<Check size={21} aria-hidden="true"/>:<Plus size={21} aria-hidden="true"/>}</button>
   <div id={`atlas-scene-${index}`} className="atlas-content" hidden={active!==index}><h3>{scene.subtitle}</h3><p>{scene.text}</p><div className="atlas-actions"><Button asChild className="atlas-link"><a href={scene.href}>{scene.cta}</a></Button><Button type="button" variant="outline" className="atlas-expand" aria-label={`Рассмотреть фото: ${scene.title}`} onClick={e=>openPhoto(index,e.currentTarget)}><Expand size={18}/></Button></div></div>
  </article>)}</div>
  <div className="wrap atlas-foot"><span>Подлинные кадры предприятий холдинга</span><a href="/sources/">Источники фотографий</a></div>
 </section>;
}

export function PhotoLightbox(){
 const [open,setOpen]=React.useState(false),[index,setIndex]=React.useState(0);
 const trigger=React.useRef<HTMLElement|null>(null);
 const step=(delta:number)=>setIndex(i=>(i+delta+scenes.length)%scenes.length);
 React.useEffect(()=>{
  const receive=(event:Event)=>{const detail=(event as CustomEvent<{index:number;trigger:HTMLElement}>).detail;if(!detail||!scenes[detail.index])return;trigger.current=detail.trigger;setIndex(detail.index);setOpen(true);};
  window.addEventListener('dolgov:photo',receive);
  const click=(event:MouseEvent)=>{const el=(event.target as Element).closest<HTMLElement>('[data-photo-index]');if(el){event.preventDefault();openPhoto(Number(el.dataset.photoIndex),el);}};
  document.addEventListener('click',click);
  return()=>{window.removeEventListener('dolgov:photo',receive);document.removeEventListener('click',click);};
 },[]);
 const scene=scenes[index];
 return <Dialog open={open} onOpenChange={setOpen}><DialogContent className="photo-lightbox" onCloseAutoFocus={e=>{e.preventDefault();trigger.current?.focus({preventScroll:true});}} onKeyDown={e=>{if(e.key==='ArrowRight'){e.preventDefault();step(1);}if(e.key==='ArrowLeft'){e.preventDefault();step(-1);}}}>
  <header className="lightbox-heading"><DialogTitle>{scene.title}</DialogTitle><DialogDescription>Фотографии из галереи ДолговГрупп. Листайте кнопками или клавишами влево и вправо.</DialogDescription></header>
  <figure className="lightbox-image"><img key={scene.image} src={`/assets/${scene.image}.webp`} alt={scene.alt}/></figure>
  <div className="lightbox-caption" aria-live="polite"><p>{scene.text}</p><span>{index+1} / {scenes.length}</span></div>
  <div className="lightbox-controls"><Button type="button" variant="outline" onClick={()=>step(-1)} aria-label="Предыдущее фото"><ChevronLeft size={22}/></Button><div className="lightbox-thumbnails">{scenes.map((item,i)=><button type="button" key={item.image} aria-label={`Фото: ${item.title}`} aria-pressed={i===index} onClick={()=>setIndex(i)}><img src={`/assets/${item.image}.webp`} alt="" loading="lazy"/></button>)}</div><Button type="button" variant="outline" onClick={()=>step(1)} aria-label="Следующее фото"><ChevronRight size={22}/></Button></div>
 </DialogContent></Dialog>;
}
