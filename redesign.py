import json
from bs4 import BeautifulSoup

def image(name,alt,cls='',eager=False):
 return f'<img src="/assets/{name}.webp" alt="{alt}" class="{cls}" loading="{"eager" if eager else "lazy"}" decoding="async"'+(' fetchpriority="high"' if eager else '')+'>'

def production_stack():
 rows=[
 ('production-harvest-aerial','Растениеводство','ЗЕМЛЯ ДАЁТ<br>НАЧАЛО.','Пшеница, кукуруза, рапс и другие культуры. Собственные поля — первая глава производственной цепочки.','/fields/','Узнать о полях','Зерновые и масличные культуры'),
 ('production-elevator-silos','Элеваторы','СОХРАНИТЬ<br>КАЖДОЕ ЗЕРНО.','Хранение и подработка урожая связывают поля с переработкой. Элеваторное хозяйство работает на полный цикл.','/fields/#storage','Хранение и переработка','Собственная производственная инфраструктура'),
 ('production-egg-sorting','Гурьевская птицефабрика','ПРОИЗВОДСТВО,<br>КОТОРОЕ ВИДНО.','Автоматизированные сбор, сортировка и упаковка яйца. Загляните на настоящую производственную линию «Курочкино».','/eggs/','Знакомство с птицефабрикой','Фотография реальной линии сортировки'),
 ('production-egg-conveyor','Курочкино','ХОРОШИЙ ПРОДУКТ.<br>ПОНЯТНЫЙ ПУТЬ.','Куриное яйцо из Гурьевска. Обсудите объём, формат упаковки и регулярность поставок для вашего бизнеса.','/eggs/#egg-request','Обсудить поставку яиц','Гурьевск · Калининградская область'),
 ('production-dairy-processing','Молочное направление','ТЕХНОЛОГИИ<br>В КАЖДОЙ ДЕТАЛИ.','Собственное животноводство и переработка. «Нежинская» и «Гусевмолоко» — молочное направление холдинга.','/products/#dairy','Посмотреть продукцию','Оборудование молочного производства'),
 ('production-meat-line','Мясное направление','ЛЮДИ, КОТОРЫЕ<br>СОЗДАЮТ ПРОДУКТ.','Производственные предприятия и торговое направление соединяют работу команды с потребностями покупателей.','/products/','Весь ассортимент направлений','Производственная линия мясной фабрики')]
 cards=''
 for i,(name,tag,title,copy,url,label,detail) in enumerate(rows):
  cards+=f'<article class="production-card" style="--card-index:{i}"><div class="production-copy"><span class="production-tag">{tag}</span><h3>{title}</h3><p>{copy}</p><div class="production-actions"><a class="button yellow" href="{url}">{label}</a></div><small>{detail}</small></div><div class="production-media">{image(name,detail)}<span class="photo-credit">Фото из галереи компании</span></div></article>'
 return f'<section class="production-section" id="production"><div class="wrap section-head"><div><span class="mini-label">Полный цикл производства</span><h2>ОТ ПОЛЯ.<br>ДО ВАШЕГО СТОЛА.</h2></div><p>Листайте — знакомьтесь с предприятиями, людьми и технологиями.</p></div><div class="production-stack">{cards}</div></section>'

def director_teaser():
 return f'<section class="director-teaser section"><div class="wrap director-teaser-grid"><figure>{image("alexander-chumikov","Александр Вячеславович Чумиков")}</figure><div><span class="mini-label">Торговое представительство · Гурьевск</span><h2>АЛЕКСАНДР<br>ЧУМИКОВ</h2><p>Директор Калининградского торгового представительства. Продукция, торговое направление и связь с компанией.</p><div class="actions"><button class="button yellow" type="button" data-contact="Сотрудничество с торговым представительством">Обсудить сотрудничество</button><a class="text-link" href="/about/#director">О руководителе</a></div></div></div></section>'

def egg_details():
 return f'''<section class="factory-detail-section" id="factory-details"><div class="factory-detail-stage"><div class="factory-scanner">{image('production-egg-conveyor','Крупный план конвейера яиц')}<div class="factory-scanline" aria-hidden="true"></div><button class="factory-hotspot is-active" data-factory-step="0" style="left:27%;top:43%" aria-label="Показать этап: сбор" aria-pressed="true"><i></i><span>Сбор</span></button><button class="factory-hotspot" data-factory-step="1" style="left:59%;top:30%" aria-label="Показать этап: сортировка" aria-pressed="false"><i></i><span>Сортировка</span></button><button class="factory-hotspot" data-factory-step="2" style="left:70%;top:68%" aria-label="Показать этап: упаковка" aria-pressed="false"><i></i><span>Упаковка</span></button></div><div class="factory-detail-copy"><span class="mini-label">Внутри производства</span><h2>У КАЖДОЙ ДЕТАЛИ<br>ЕСТЬ СВОЯ РОЛЬ.</h2><div class="factory-detail-panel" aria-live="polite"><span class="detail-step">Сбор яйца</span><h3>ДВИЖЕНИЕ<br>БЕЗ ПАУЗ.</h3><p>Автоматизированная производственная цепочка ведёт яйцо к сортировке и упаковке.</p></div><div class="factory-step-controls"><button class="active" data-factory-step="0" aria-pressed="true" type="button">Сбор</button><button data-factory-step="1" aria-pressed="false" type="button">Сортировка</button><button data-factory-step="2" aria-pressed="false" type="button">Упаковка</button></div></div></div></section>'''

def transform_page(path,html):
 s=BeautifulSoup(html,'html.parser');s.body['class']=['cinematic']+(['home-page'] if path=='/' else [])
 for n in s.select('dialog#contact-dialog'):n.decompose()
 s.body.append(s.new_tag('div',id='ui-root'))
 for file in ['cinematic.css','ui.css','production-gallery.css']:s.head.append(s.new_tag('link',rel='stylesheet',href='/assets/'+file))
 for file,typ in [('cinematic.js',None),('ui.js','module')]:
  n=s.new_tag('script',src='/assets/'+file);n['defer']=''
  if typ:n['type']=typ
  s.head.append(n)
 s.head.append(s.new_tag('link',rel='manifest',href='/manifest.webmanifest'))
 s.head.append(s.new_tag('link',rel='apple-touch-icon',href='/assets/apple-touch-icon.png'))
 s.head.append(s.new_tag('meta',attrs={'name':'apple-mobile-web-app-capable','content':'yes'}))
 s.head.append(s.new_tag('meta',attrs={'name':'mobile-web-app-capable','content':'yes'}))
 s.head.append(s.new_tag('meta',attrs={'name':'apple-mobile-web-app-status-bar-style','content':'black-translucent'}))
 meta=s.find('meta',attrs={'name':'theme-color'})
 if meta:meta['content']='#0e1b12'
 for n in s.select('.source-note'):
  if 'Подтверждённая фотография руководителя' in n.get_text():n.decompose()
 for n in s.select('.director-placeholder'):n.replace_with(BeautifulSoup(f'<figure class="director-real">{image("alexander-chumikov","Александр Вячеславович Чумиков")}</figure>','html.parser'))
 for n in s.select('.director-copy p'):
  if 'указан в корпоративном справочнике' in n.get_text():n.string='Александр Вячеславович Чумиков руководит Калининградским торговым представительством. Должность подтверждена корпоративным справочником холдинга.'
 if path=='/':
  hero=s.select_one('.hero-photo');hero['src']='/assets/production-harvest-wide.webp';hero['alt']='Комбайн во время уборки урожая на полях холдинга'
  media=s.new_tag('div',attrs={'class':'hero-media'})
  hero.wrap(media)
  media.append(s.select_one('.hero-stamp').extract())
  hero_footer=s.select_one('.hero-footer')
  hero_footer.select_one('p').decompose()
  hero_footer.select_one('.scroll-cue').contents[-1].replace_with('О холдинге')
  s.select_one('.hero-content').append(hero_footer.extract())
  s.select_one('.hero-content').insert_after(media.extract())
  s.select_one('.hero h1').clear();s.select_one('.hero h1').append(BeautifulSoup('<span class="line"><span>ЗЕМЛЯ. ЛЮДИ.</span></span><span class="line"><span>НАСТОЯЩИЙ</span></span><span class="line"><span>ПРОДУКТ.</span></span>','html.parser'))
  s.select_one('.hero-copy').string='Выращиваем. Производим. Объединяем. Полный агропромышленный цикл на Калининградской земле.'
  intro=s.select_one('#introduction h2');intro.clear();intro.append(BeautifulSoup('БОЛЬШОЕ ДЕЛО.<br>ОТ САМОГО<br>ПЕРВОГО ЗЕРНА.','html.parser'))
  s.select_one('.journey').replace_with(BeautifulSoup(production_stack(),'html.parser'))
  s.select_one('#introduction').insert_after(BeautifulSoup('<div id="production-gallery"></div>','html.parser'))
  s.select_one('.product-showcase').find_parent('section').replace_with(BeautifulSoup(director_teaser(),'html.parser'))
 if path=='/stores/':
  for file in ['leaflet.css','stores.css']:s.head.append(s.new_tag('link',rel='stylesheet',href='/assets/'+file))
 if path=='/eggs/':
  h=s.select_one('.egg-hero h1');h.clear();h.append(BeautifulSoup('ГУРЬЕВСК.<br>ХОРОШЕЕ УТРО<br>НАЧИНАЕТСЯ ЗДЕСЬ.','html.parser'))
  s.select_one('.egg-hero').parent.insert_after(BeautifulSoup(egg_details(),'html.parser'))
  gallery=s.select_one('.photo-pair')
  if gallery:
   for im,name,alt in zip(gallery.select('img'),['production-egg-sorting','production-egg-packing'],['Линия сортировки яиц Гурьевской птицефабрики','Фасовка яиц в лотки на птицефабрике']):im['src']='/assets/'+name+'.webp';im['alt']=alt
   for fig,t in zip(gallery.select('figcaption'),['Сортировка на производственной линии','Фасовка и подготовка к поставке']):fig.string=t
 if path=='/products/':
  for card in s.select('.catalog-card'):
   text=card.get_text();name='production-dairy-packaging' if 'Молочное направление' in text else 'production-meat-line' if 'Мясное направление' in text else 'production-egg-conveyor' if 'Жидкий меланж' in text else None
   if name:card.select_one('img')['src']='/assets/'+name+'.webp'
 if path=='/sources/':
  for n in s.select('.source-item p'):
   if 'Достоверный портрет не найден' in n.get_text():n.string='Александр Вячеславович Чумиков — директор КТП в Гурьевске по корпоративному справочнику. Портрет предоставлен пользователем для этой концепции.'
  s.select_one('.source-list').append(BeautifulSoup('<article class="source-item"><h2>Портрет руководителя</h2><p>Фотография Александра Чумикова предоставлена пользователем в этом проекте.</p></article>','html.parser'))
 photo_indices={'production-harvest-aerial':0,'production-egg-sorting':1,'production-dairy-processing':2,'production-meat-line':3,'production-elevator-silos':4,'production-egg-conveyor':5,'production-egg-packing':6,'production-dairy-packaging':7}
 for media in s.select('.production-media, .factory-scanner'):
  im=media.select_one('img')
  if not im:continue
  name=im.get('src','').split('/')[-1].replace('.webp','')
  if name not in photo_indices:continue
  button=s.new_tag('button',type='button',attrs={'class':'photo-inspect','data-photo-index':str(photo_indices[name]),'aria-label':'Рассмотреть фото: '+im.get('alt','Производство')})
  button.append(BeautifulSoup('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5"/></svg><span>Рассмотреть</span>','html.parser'))
  media.append(button)
 footer=s.select_one('.footer-bottom>div')
 if footer:
  n=s.new_tag('button',type='button',attrs={'data-install':'','hidden':''});n.string='Установить приложение';footer.append(n)
 return str(s)

def write_pwa(dist):
 manifest={'id':'/','name':'ДолговГрупп — демонстрационная концепция','short_name':'ДолговГрупп','description':'Поля, производство, продукция и контакты агрохолдинга. Демонстрационная концепция.','lang':'ru','start_url':'/','scope':'/','display':'standalone','background_color':'#0e1b12','theme_color':'#0e1b12','prefer_related_applications':False,'icons':[{'src':'/assets/icon-192.png','sizes':'192x192','type':'image/png','purpose':'any'},{'src':'/assets/icon-512.png','sizes':'512x512','type':'image/png','purpose':'any'},{'src':'/assets/icon-maskable-512.png','sizes':'512x512','type':'image/png','purpose':'maskable'}],'shortcuts':[{'name':'Яйца Курочкино','url':'/eggs/'},{'name':'Контакты','url':'/contacts/'}]}
 (dist/'manifest.webmanifest').write_text(json.dumps(manifest,ensure_ascii=False,indent=2),encoding='utf-8')
 (dist/'offline.html').write_text('<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Вы офлайн — ДолговГрупп</title><link rel="stylesheet" href="/assets/site.css"><link rel="stylesheet" href="/assets/cinematic.css"></head><body class="cinematic"><main class="wrap section"><span class="mini-label">Сохранённая версия</span><h1 style="font:600 clamp(50px,8vw,100px)/1 Oswald,sans-serif">СЕЙЧАС ВЫ ОФЛАЙН.</h1><p style="margin-top:30px;font-size:19px">Основные страницы доступны без подключения. Для почты и внешних карт понадобится интернет.</p><div class="actions"><a class="button yellow" href="/">На главную</a><a class="button outline" href="/contacts/">Контакты компании</a></div></main></body></html>',encoding='utf-8')

def apply_redesign(dist):
 for f in dist.rglob('index.html'):
  path='/'+f.parent.relative_to(dist).as_posix().strip('.')
  path=path.rstrip('/')+'/'
  f.write_text(transform_page(path,f.read_text(encoding='utf-8')),encoding='utf-8')
 write_pwa(dist)
