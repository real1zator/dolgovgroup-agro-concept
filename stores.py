from pathlib import Path
import json

SOURCE = 'https://www.newkaliningrad.ru/catalog/12003017-dolgovgrupp-kievskaya-1.html'

def stores_page():
    shops = json.loads((Path(__file__).parent / 'src/stores.json').read_text(encoding='utf-8'))
    return f'''<section class="stores-hero wrap">
      <div class="breadcrumb"><a href="/">Главная</a><span>/</span><span>Магазины</span></div>
      <div class="stores-intro"><div><span class="mini-label">Фирменная сеть ДолговГрупп</span><h1>Наш продукт</h1></div>
      <p>Найдите магазин в Калининграде и области. Выберите адрес на карте или в списке, чтобы построить маршрут.</p></div>
    </section>
    <section class="wrap store-directory" aria-label="Поиск магазинов">
      <aside class="store-sidebar">
        <h2>Где купить</h2>
        <div class="field"><label for="store-search">Улица или адрес</label><input id="store-search" type="search" placeholder="Например, Киевская" autocomplete="off"></div>
        <div class="field"><label for="store-city">Населённый пункт</label><select id="store-city"><option value="">Вся область</option></select></div>
        <div class="store-results-head"><p id="store-count" role="status">{len(shops)} адресов в справочнике</p><button id="store-reset" type="button" class="store-reset">Сбросить</button></div>
        <ul class="store-results" id="store-results" aria-label="Найденные магазины"></ul>
      </aside>
      <div class="store-map-panel">
        <div class="store-map-top"><strong>Калининградская область</strong><button id="store-fit" class="store-reset" type="button">Показать все найденные</button></div>
        <div id="store-map" aria-label="Карта магазинов «Наш продукт»"></div>
        <p id="store-map-message" class="store-map-message" hidden>Подложка карты сейчас недоступна. Адреса и ссылки на маршруты есть в списке.</p>
      </div>
    </section>
    <div class="wrap store-notes"><p>Адреса и координаты взяты из регионального справочника. Перед поездкой уточните режим работы и наличие товаров.</p>
      <a href="{SOURCE}" target="_blank" rel="noopener">Справочник магазинов</a> <a href="tel:+78003339594">8 800 333-95-94</a></div>
    <noscript><p class="wrap"><a href="{SOURCE}">Открыть список адресов в справочнике</a></p></noscript>
    <script type="module" src="/assets/stores.js"></script>'''
