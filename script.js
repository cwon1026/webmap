const places = [
  {
    id: "home",
    name: "내가 사는 곳 · 해남군",
    category: "거주지",
    emoji: "🏠",
    lat: 34.5731,
    lng: 126.5990,
    description: "전라남도 최남단, 땅끝 해남에서 살고 있어요. 바다와 산, 넓은 들판이 어우러진 조용한 고장이에요.",
  },
  {
    id: "daeheungsa",
    name: "대흥사",
    category: "사찰 · 문화유산",
    emoji: "🛕",
    lat: 34.4764,
    lng: 126.6169,
    description: "두륜산 자락의 천년 고찰. 울창한 숲길과 국보·보물이 어우러진 명상과 산책의 명소예요.",
  },
  {
    id: "dinosaur",
    name: "해남 공룡박물관",
    category: "박물관 · 체험",
    emoji: "🦕",
    lat: 34.5508,
    lng: 126.5186,
    description: "공룡 발자국 화석과 체험 전시가 있는 곳. 어릴 적부터 공룡을 좋아해서 자주 찾는 박물관이에요.",
  },
  {
    id: "landend",
    name: "땅끝 전망대",
    category: "전망 · 명소",
    emoji: "🌅",
    lat: 34.2947,
    lng: 126.5097,
    description: "한반도 최남단 땅끝마을의 상징. 바다와 섬, 노을이 펼쳐지는 풍경을 보며 마음을 비우곤 해요.",
  },
];

const map = L.map("map", {
  scrollWheelZoom: true,
}).setView([34.42, 126.57], 10);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  maxZoom: 18,
}).addTo(map);

const markers = {};

function createEmojiIcon(emoji) {
  return L.divIcon({
    className: "emoji-marker",
    html: `<span>${emoji}</span>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -18],
  });
}

function buildPopupContent(place) {
  return `
    <div class="popup-card">
      <div class="popup-emoji">${place.emoji}</div>
      <div class="popup-name">${place.name}</div>
      <span class="popup-category">${place.category}</span>
      <p class="popup-desc">${place.description}</p>
    </div>
  `;
}

places.forEach((place) => {
  const marker = L.marker([place.lat, place.lng], {
    icon: createEmojiIcon(place.emoji),
  })
    .addTo(map)
    .bindPopup(buildPopupContent(place), {
      maxWidth: 280,
      className: "custom-popup",
    });

  markers[place.id] = marker;
});

const bounds = L.latLngBounds(places.map((p) => [p.lat, p.lng]));
map.fitBounds(bounds, { padding: [50, 50] });

const listEl = document.getElementById("place-list");

places.forEach((place) => {
  const li = document.createElement("li");
  li.innerHTML = `
    <span class="place-item-emoji">${place.emoji}</span>
    <span class="place-item-name">${place.name}</span>
    <div class="place-item-category">${place.category}</div>
  `;

  li.addEventListener("click", () => {
    map.setView([place.lat, place.lng], 13, { animate: true });
    markers[place.id].openPopup();
  });

  listEl.appendChild(li);
});
