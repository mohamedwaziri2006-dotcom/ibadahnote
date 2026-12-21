const TODAY = new Date().toISOString().slice(0, 10);
const STORAGE_KEY = `ibadahnote_${TODAY}`;
const NOTES_KEY = 'ibadahnote_notes_v1';
const PROFILE_KEY = 'ibadahnote_profile_v1';

const CITY_COORDS = {
  'Dar es Salaam': { lat: -6.7924, lon: 39.2083 },
  'Dodoma': { lat: -6.163, lon: 35.7516 },
  'Arusha': { lat: -3.3869, lon: 36.683 },
  'Mwanza': { lat: -2.5164, lon: 32.9175 },
  'Zanzibar': { lat: -6.1659, lon: 39.2026 },
  'Mbeya': { lat: -8.9094, lon: 33.4608 }
};

const KAABA = { lat: 21.4225, lon: 39.8262 };

// Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

// Install prompt
let deferredPrompt = null;
const installBtn = document.getElementById('installBtn');
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.hidden = false;
});
installBtn.addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBtn.hidden = true;
});

// Bottom nav (5 tabs)
document.querySelectorAll('.nav-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-btn').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
    if (btn.dataset.tab === 'tab-statistics') renderStatistics();
  });
});

// Profile
const profile = JSON.parse(localStorage.getItem(PROFILE_KEY)) || {
  name: 'Mwumini',
  city: 'Dar es Salaam'
};

const profileNameInput = document.getElementById('profileNameInput');
const citySelect = document.getElementById('citySelect');
profileNameInput.value = profile.name;
citySelect.value = profile.city;

function applyProfileUI() {
  document.getElementById('headerName').textContent = profile.name || 'Mwumini';
  document.getElementById('activeCityBadge').textContent = profile.city;
  updateQiblaFromCoords(CITY_COORDS[profile.city], `Kulingana na ${profile.city}`);
}

document.getElementById('saveProfileBtn').addEventListener('click', () => {
  profile.name = profileNameInput.value.trim() || 'Mwumini';
  profile.city = citySelect.value;
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  applyProfileUI();
  loadTimes(profile.city);
});

// Daily state
const state = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {
  prayers: { fajr: false, dhuhr: false, asr: false, maghrib: false, isha: false },
  tasbih: 0,
  dhikr: 'SubhanAllah'
};

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  renderSummary();
}

function renderSummary() {
  const done = Object.values(state.prayers).filter(Boolean).length;
  document.getElementById('todayScore').textContent = `${done} / 5 Sala`;
  document.getElementById('tasbihTotalToday').textContent = state.tasbih;
  document.getElementById('tasbihNumber').textContent = state.tasbih;
  document.getElementById('activeDhikrLabel').textContent = state.dhikr;
}

document.querySelectorAll('#prayerChecks input').forEach((input) => {
  const key = input.dataset.prayer;
  input.checked = Boolean(state.prayers[key]);
  input.addEventListener('change', () => {
    state.prayers[key] = input.checked;
    saveState();
  });
});

// Tasbih
document.querySelectorAll('.dhikr-chip').forEach((chip) => {
  if (chip.dataset.dhikr === state.dhikr) chip.classList.add('active');
  chip.addEventListener('click', () => {
    document.querySelectorAll('.dhikr-chip').forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    state.dhikr = chip.dataset.dhikr;
    saveState();
  });
});

document.getElementById('tapTasbih').addEventListener('click', () => {
  state.tasbih += 1;
  if (navigator.vibrate) navigator.vibrate(20);
  saveState();
});

document.getElementById('resetTasbih').addEventListener('click', () => {
  state.tasbih = 0;
  saveState();
});

// Notes
const notesList = document.getElementById('notesList');
function renderNotes() {
  const notes = JSON.parse(localStorage.getItem(NOTES_KEY)) || [];
  notesList.innerHTML = notes
    .map((n) => `<li><strong>${n.date}:</strong> ${n.text}</li>`)
    .join('');
}

document.getElementById('saveNoteBtn').addEventListener('click', () => {
  const input = document.getElementById('ibadahNoteInput');
  const text = input.value.trim();
  if (!text) return;
  const notes = JSON.parse(localStorage.getItem(NOTES_KEY)) || [];
  notes.unshift({ date: TODAY, text });
  localStorage.setItem(NOTES_KEY, JSON.stringify(notes.slice(0, 50)));
  input.value = '';
  renderNotes();
});

// Qibla calculation
let currentQiblaBearing = 0;
function calcQiblaBearing(lat, lon) {
  const toRad = (d) => (d * Math.PI) / 180;
  const toDeg = (r) => (r * 180) / Math.PI;
  const dLon = toRad(KAABA.lon - lon);
  const y = Math.sin(dLon) * Math.cos(toRad(KAABA.lat));
  const x =
    Math.cos(toRad(lat)) * Math.sin(toRad(KAABA.lat)) -
    Math.sin(toRad(lat)) * Math.cos(toRad(KAABA.lat)) * Math.cos(dLon);
  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}

function updateQiblaFromCoords(coords, statusText) {
  currentQiblaBearing = calcQiblaBearing(coords.lat, coords.lon);
  document.getElementById('qiblaBearing').textContent = `${currentQiblaBearing.toFixed(1)}°`;
  document.getElementById('qiblaStatus').textContent = statusText;
  document.getElementById('qiblaNeedle').style.transform = `rotate(${currentQiblaBearing}deg)`;
}

document.getElementById('enableCompassBtn').addEventListener('click', async () => {
  if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
    const perm = await DeviceOrientationEvent.requestPermission();
    if (perm !== 'granted') return;
  }
  window.addEventListener('deviceorientationabsolute', handleOrientation, true);
  window.addEventListener('deviceorientation', handleOrientation, true);
  document.getElementById('qiblaStatus').textContent = 'Sensor ya simu imewashwa';
});

function handleOrientation(e) {
  const heading = e.webkitCompassHeading ?? (typeof e.alpha === 'number' ? 360 - e.alpha : null);
  if (heading === null) return;
  const angle = (currentQiblaBearing - heading + 360) % 360;
  document.getElementById('qiblaNeedle').style.transform = `rotate(${angle}deg)`;
}

// Statistics (last 7 days)
function renderStatistics() {
  let totalPrayers = 0;
  let totalTasbih = 0;
  const rows = [];

  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const keyDate = d.toISOString().slice(0, 10);
    const dayData = JSON.parse(localStorage.getItem(`ibadahnote_${keyDate}`)) || {
      prayers: {},
      tasbih: 0
    };
    const pCount = Object.values(dayData.prayers || {}).filter(Boolean).length;
    totalPrayers += pCount;
    totalTasbih += Number(dayData.tasbih || 0);
    rows.push(
      `<div class="weekly-row"><span>${keyDate}</span><strong>${pCount}/5 Sala • ${dayData.tasbih || 0} Dhikr</strong></div>`
    );
  }

  document.getElementById('statPrayers7').textContent = `${totalPrayers} / 35`;
  document.getElementById('statTasbih7').textContent = totalTasbih;
  document.getElementById('weeklyBreakdown').innerHTML = rows.join('');
}

// Export & Clear data
document.getElementById('exportDataBtn').addEventListener('click', () => {
  const dump = {
    profile,
    notes: JSON.parse(localStorage.getItem(NOTES_KEY)) || [],
    today: state
  };
  const blob = new Blob([JSON.stringify(dump, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ibadahnote-backup-${TODAY}.json`;
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById('clearDataBtn').addEventListener('click', () => {
  if (!confirm('Una uhakika unataka kufuta data zote za IbadahNote?')) return;
  Object.keys(localStorage)
    .filter((k) => k.startsWith('ibadahnote_'))
    .forEach((k) => localStorage.removeItem(k));
  location.reload();
});

// Prayer times
async function loadTimes(city) {
  const cacheKey = `ibadahnote_times_${city}`;
  const cached = localStorage.getItem(cacheKey);
  if (cached) applyTimes(JSON.parse(cached));

  try {
    const res = await fetch(
      `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(city)}&country=Tanzania&method=3`
    );
    const data = await res.json();
    if (data.code === 200) {
      localStorage.setItem(cacheKey, JSON.stringify(data.data));
      applyTimes(data.data);
    }
  } catch (_) {}
}

function applyTimes(data) {
  ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'].forEach((p) => {
    document.getElementById(`t-${p}`).textContent = data.timings[p];
  });
  const h = data.date.hijri;
  document.getElementById('hijriSub').textContent = `${h.day} ${h.month.en} ${h.year} AH`;
}

applyProfileUI();
renderSummary();
renderNotes();
loadTimes(profile.city);