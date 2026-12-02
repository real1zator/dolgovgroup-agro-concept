import L from 'leaflet';
import shops from './stores.json';

window.L = L;
await import('leaflet.markercluster');

const list = document.querySelector('#store-results');
const search = document.querySelector('#store-search');
const city = document.querySelector('#store-city');
const count = document.querySelector('#store-count');
const fit = document.querySelector('#store-fit');
const message = document.querySelector('#store-map-message');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const compare = new Intl.Collator('ru', { numeric: true });
const normalize = text => text.toLowerCase().replaceAll('ё', 'е').replace(/[^а-яa-z0-9]+/g, ' ').trim();

for (const name of [...new Set(shops.map(shop => shop.city))].sort(compare.compare)) {
  city.add(new Option(name, name));
}

const map = L.map('store-map', { scrollWheelZoom: false, maxZoom: 19 }).setView([54.748, 21.039], 9);
L.control.scale({ imperial: false }).addTo(map);
const tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  maxZoom: 19,
}).addTo(map);
let loadedTile = false;
tiles.on('tileload', () => { loadedTile = true; message.hidden = true; });
tiles.on('tileerror', () => { if (!loadedTile) message.hidden = false; });
window.addEventListener('offline', () => { message.hidden = false; });
window.addEventListener('online', () => { loadedTile = false; tiles.redraw(); });
if (!navigator.onLine) message.hidden = false;

const markers = L.markerClusterGroup({
  maxClusterRadius: 42,
  showCoverageOnHover: false,
  animate: !reducedMotion.matches,
  iconCreateFunction(cluster) {
    const total = cluster.getChildCount();
    return L.divIcon({
      className: 'store-cluster',
      html: '<span>' + total + '</span>',
      iconSize: [36, 36],
    });
  },
}).addTo(map);
markers.on('layeradd', ({ layer }) => {
  if (typeof layer.getChildCount !== 'function') return;
  const icon = layer.getElement();
  icon?.setAttribute('aria-label', `Группа магазинов: ${layer.getChildCount()}. Приблизить`);
});
const pins = new Map();
const cards = new Map();
const plural = new Intl.PluralRules('ru');
const endings = { one: 'адрес', few: 'адреса', many: 'адресов', other: 'адреса' };
let visible = shops;
let active = null;

function routeLink(shop) {
  const link = document.createElement('a');
  const route = new URL('https://yandex.ru/maps/');
  route.searchParams.set('rtext', `~${shop.lat},${shop.lon}`);
  route.searchParams.set('rtt', 'auto');
  link.href = route;
  link.target = '_blank';
  link.rel = 'noopener';
  link.textContent = 'Маршрут';
  link.className = 'store-route';
  link.setAttribute('aria-label', `Маршрут: ${shop.city}, ${shop.address}`);
  return link;
}

function viewResults() {
  const points = visible.length ? visible : shops;
  map.fitBounds(points.map(shop => [shop.lat, shop.lon]), { padding: [30, 30], maxZoom: 15, animate: false });
}

function selectShop(shop, fromPin) {
  if (active) {
    cards.get(active)?.classList.remove('is-selected');
    cards.get(active)?.querySelector('button').setAttribute('aria-pressed', 'false');
    pins.get(active)?.getElement()?.classList.remove('is-selected');
    pins.get(active)?.setZIndexOffset(0);
  }
  active = shop;
  const card = cards.get(shop);
  const marker = pins.get(shop);
  card.classList.add('is-selected');
  card.querySelector('button').setAttribute('aria-pressed', 'true');
  marker.getElement()?.classList.add('is-selected');
  marker.setZIndexOffset(500);
  if (!fromPin) {
    map.setView(marker.getLatLng(), Math.max(map.getZoom(), 15), { animate: false });
    markers.zoomToShowLayer(marker, () => {
      if (active !== shop) return;
      marker.getElement()?.classList.add('is-selected');
      marker.openPopup();
    });
  } else {
    marker.openPopup();
  }
  if (fromPin) list.scrollTop = card.offsetTop - list.offsetTop;
}

function render() {
  const words = normalize(search.value).split(' ').filter(Boolean);
  visible = shops.filter(shop => (!city.value || shop.city === city.value)
    && words.every(word => normalize(`${shop.city} ${shop.address}`).includes(word)));
  active = null;
  markers.clearLayers();
  pins.clear();
  cards.clear();
  list.replaceChildren();
  count.textContent = `${visible.length} ${endings[plural.select(visible.length)]}`;
  fit.disabled = !visible.length;

  for (const shop of visible) {
    const card = document.createElement('li');
    const select = document.createElement('button');
    const title = document.createElement('strong');
    const locality = document.createElement('span');
    const label = `${shop.city}, ${shop.address}`;
    select.type = 'button';
    select.setAttribute('aria-pressed', 'false');
    title.textContent = shop.address;
    locality.textContent = shop.city;
    select.append(title, locality);
    select.addEventListener('click', () => selectShop(shop, false));
    card.append(select, routeLink(shop));
    list.append(card);
    cards.set(shop, card);

    const marker = L.marker([shop.lat, shop.lon], {
      icon: L.divIcon({ className: 'store-pin', iconSize: [27, 27], iconAnchor: [13, 13], popupAnchor: [0, -13] }),
      title: label,
    });
    marker.on('add', () => {
      marker.getElement()?.setAttribute('aria-label', label);
      marker.getElement()?.classList.toggle('is-selected', active === shop);
    });
    const popup = document.createElement('div');
    const address = document.createElement('strong');
    address.textContent = label;
    popup.append(address, routeLink(shop));
    marker.bindPopup(popup);
    marker.on('click', () => selectShop(shop, true));
    pins.set(shop, marker);
  }
  markers.addLayers([...pins.values()]);

  if (!visible.length) {
    const empty = document.createElement('li');
    empty.className = 'store-empty';
    empty.textContent = 'Адрес не найден. Попробуйте другую улицу или сбросьте фильтры.';
    list.append(empty);
  }
  list.scrollTop = 0;
  viewResults();
}

search.addEventListener('input', render);
city.addEventListener('change', render);
fit.addEventListener('click', viewResults);
document.querySelector('#store-reset').addEventListener('click', () => {
  search.value = '';
  city.value = '';
  render();
  search.focus();
});
render();
