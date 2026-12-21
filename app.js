const TODAY = new Date().toISOString().slice(0, 10);
const STORAGE_KEY = `ibadahnote_${TODAY}`;
const NOTES_KEY = 'ibadahnote_notes_v1';
const PROFILE_KEY = 'ibadahnote_profile_v1';
const LANG_KEY = 'ibadahnote_lang_v1';

const LANGS = ['sw', 'en', 'ar'];

const I18N = {
  sw: {
    code: 'SW',
    dir: 'ltr',
    salaam: 'Salaam',
    prayersOf: 'Sala',
    dhikr: 'Dhikr',
    todayPrayers: 'Sala za Leo',
    prayerTimes: 'Nyakati za Sala',
    noteTitle: 'Note ya Ibada',
    notePlaceholder: 'Andika tafakari, saumu, sadaqah, au aya uliyosoma leo...',
    saveNote: 'Hifadhi Note',
    duaTag: 'Dua ya Leo',
    duaText: 'Mola wangu, nizidishie elimu.',
    qiblaTitle: 'Mwelekeo wa Qibla',
    fromNorth: 'kutoka Kaskazini',
    enableCompass: 'Washa Sensor ya Simu (Compass)',
    tapCount: 'Gusa Kuhesabu',
    statPrayers7: 'Jumla ya Sala (Siku 7)',
    statTasbih7: 'Jumla ya Dhikr (Siku 7)',
    weeklyTitle: 'Muhtasari wa Siku 7',
    profileTitle: 'Wasifu & Mipangilio',
    nameLabel: 'Jina Lako',
    cityLabel: 'Mji wa Nyakati za Sala & Qibla',
    saveProfile: 'Hifadhi Wasifu',
    dataTitle: 'Data ya App',
    clearData: 'Futa Data',
    install: 'Install',
    notifTitle: 'Vikumbusho vya Sala',
    notifOff: 'Hali haijawashwa.',
    notifDenied: 'Ruhusa ilikataliwa kwenye browser.',
    notifEnabled: 'Vikumbusho vimewashwa.',
    enable: 'Washa',
    test: 'Jaribu',
    testBody: 'Ukumbusho wa majaribio kutoka IbadahNote.',
    nav: { home: 'Home', qibla: 'Qibla', tasbih: 'Tasbih', statistics: 'Statistics', profile: 'Profile' },
    prayers: { fajr: 'Alfajiri', dhuhr: 'Adhuhuri', asr: 'Alasiri', maghrib: 'Magharibi', isha: 'Isha' }
  },
  en: {
    code: 'EN',
    dir: 'ltr',
    salaam: 'Salaam',
    prayersOf: 'Prayers',
    dhikr: 'Dhikr',
    todayPrayers: "Today's Prayers",
    prayerTimes: 'Prayer Times',
    noteTitle: 'Worship Note',
    notePlaceholder: 'Write a reflection, fasting, charity, or verse read today...',
    saveNote: 'Save Note',
    duaTag: 'Dua of the Day',
    duaText: 'My Lord, increase me in knowledge.',
    qiblaTitle: 'Qibla Direction',
    fromNorth: 'from North',
    enableCompass: 'Enable Phone Compass',
    tapCount: 'Tap to Count',
    statPrayers7: 'Total Prayers (7 Days)',
    statTasbih7: 'Total Dhikr (7 Days)',
    weeklyTitle: '7-Day Summary',
    profileTitle: 'Profile & Settings',
    nameLabel: 'Your Name',
    cityLabel: 'City for Prayer Times & Qibla',
    saveProfile: 'Save Profile',
    dataTitle: 'App Data',
    clearData: 'Clear Data',
    install: 'Install',
    notifTitle: 'Prayer Reminders',
    notifOff: 'Notifications are off.',
    notifDenied: 'Permission blocked in browser.',
    notifEnabled: 'Notifications enabled.',
    enable: 'Enable',
    test: 'Test',
    testBody: 'Test reminder from IbadahNote.',
    nav: { home: 'Home', qibla: 'Qibla', tasbih: 'Tasbih', statistics: 'Statistics', profile: 'Profile' },
    prayers: { fajr: 'Fajr', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha' }
  },
  ar: {
    code: 'AR',
    dir: 'rtl',
    salaam: 'السلام',
    prayersOf: 'صلوات',
    dhikr: 'ذكر',
    todayPrayers: 'صلوات اليوم',
    prayerTimes: 'مواقيت الصلاة',
    noteTitle: 'ملاحظة العبادة',
    notePlaceholder: 'اكتب تأملاً أو صياماً أو صدقة أو آية قرأتها اليوم...',
    saveNote: 'حفظ الملاحظة',
    duaTag: 'دعاء اليوم',
    duaText: 'رب زدني علماً.',
    qiblaTitle: 'اتجاه القبلة',
    fromNorth: 'من الشمال',
    enableCompass: 'تفعيل البوصلة',
    tapCount: 'اضغط للعد',
    statPrayers7: 'مجموع الصلوات (7 أيام)',
    statTasbih7: 'مجموع الأذكار (7 أيام)',
    weeklyTitle: 'ملخص 7 أيام',
    profileTitle: 'الملف الشخصي والإعدادات',
    nameLabel: 'اسمك',
    cityLabel: 'المدينة لمواقيت الصلاة والقبلة',
    saveProfile: 'حفظ الملف',
    dataTitle: 'بيانات التطبيق',
    clearData: 'حذف البيانات',
    install: 'تثبيت',
    notifTitle: 'تذكيرات الصلاة',
    notifOff: 'التنبيهات متوقفة.',
    notifDenied: 'تم رفض الإذن من المتصفح.',
    notifEnabled: 'التنبيهات مفعلة.',
    enable: 'تفعيل',
    test: 'تجربة',
    testBody: 'تذكير تجريبي من IbadahNote.',
    nav: { home: 'الرئيسية', qibla: 'القبلة', tasbih: 'التسبيح', statistics: 'الإحصاء', profile: 'الحساب' },
    prayers: { fajr: 'الفجر', dhuhr: 'الظهر', asr: 'العصر', maghrib: 'المغرب', isha: 'العشاء' }
  }
};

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

// Language state (SW -> EN -> AR)
let currentLang = localStorage.getItem(LANG_KEY) || 'sw';
if (!I18N[currentLang]) currentLang = 'sw';

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem(LANG_KEY, lang);
  const t = I18N[lang];

  document.documentElement.lang = lang;
  document.documentElement.dir = t.dir;
  document.getElementById('langCode').textContent = t.code;

  document.getElementById('salaamLabel').textContent = t.salaam;
  document.getElementById('dhikrUnit').textContent = t.dhikr;
  document.getElementById('todayPrayersTitle').textContent = t.todayPrayers;
  document.getElementById('homeTimesTitle').textContent = t.prayerTimes;
  document.getElementById('noteTitle').textContent = t.noteTitle;
  document.getElementById('ibadahNoteInput').placeholder = t.notePlaceholder;
  document.getElementById('saveNoteText').textContent = t.saveNote;
  document.getElementById('duaTag').textContent = t.duaTag;
  document.getElementById('duaText').textContent = t.duaText;
  document.getElementById('qiblaTitle').textContent = t.qiblaTitle;
  document.getElementById('fromNorthText').textContent = t.fromNorth;
  document.getElementById('enableCompassText').textContent = t.enableCompass;
  document.getElementById('tapText').textContent = t.tapCount;
  document.getElementById('statPrayersLabel').textContent = t.statPrayers7;
  document.getElementById('statTasbihLabel').textContent = t.statTasbih7;
  document.getElementById('weeklyTitle').textContent = t.weeklyTitle;
  document.getElementById('profileTitle').textContent = t.profileTitle;
  document.getElementById('nameLabel').textContent = t.nameLabel;
  document.getElementById('cityLabel').textContent = t.cityLabel;
  document.getElementById('saveProfileText').textContent = t.saveProfile;
  document.getElementById('dataTitle').textContent = t.dataTitle;
  document.getElementById('clearDataText').textContent = t.clearData;
  document.getElementById('installText').textContent = t.install;
  document.getElementById('notifTitle').textContent = t.notifTitle;
  document.getElementById('enableNotifBtn').textContent = t.enable;
  document.getElementById('testNotifBtn').textContent = t.test;

  document.querySelectorAll('[data-nav]').forEach((el) => {
    el.textContent = t.nav[el.dataset.nav];
  });
  document.querySelectorAll('[data-p-label]').forEach((el) => {
    el.textContent = t.prayers[el.dataset.pLabel];
  });

  renderSummary();
  renderNotifStatus();
}

document.getElementById('langBtn').addEventListener('click', () => {
  const next = LANGS[(LANGS.indexOf(currentLang) + 1) % LANGS.length];
  applyLanguage(next);
});

// Notification panel
const notifPanel = document.getElementById('notifPanel');
const notifBtn = document.getElementById('notifBtn');
const notifDot = document.getElementById('notifDot');

function renderNotifStatus() {
  const t = I18N[currentLang];
  const statusEl = document.getElementById('notifStatus');
  if (!('Notification' in window)) {
    statusEl.textContent = t.notifOff;
    notifDot.hidden = true;
    return;
  }
  if (Notification.permission === 'granted') {
    statusEl.textContent = t.notifEnabled;
    notifDot.hidden = true;
  } else if (Notification.permission === 'denied') {
    statusEl.textContent = t.notifDenied;
    notifDot.hidden = false;
  } else {
    statusEl.textContent = t.notifOff;
    notifDot.hidden = false;
  }
}

notifBtn.addEventListener('click', () => {
  const isOpen = !notifPanel.hidden;
  notifPanel.hidden = isOpen;
  notifBtn.setAttribute('aria-expanded', String(!isOpen));
});
document.getElementById('closeNotifBtn').addEventListener('click', () => {
  notifPanel.hidden = true;
  notifBtn.setAttribute('aria-expanded', 'false');
});

document.getElementById('enableNotifBtn').addEventListener('click', async () => {
  if (!('Notification' in window)) return;
  await Notification.requestPermission();
  renderNotifStatus();
});

document.getElementById('testNotifBtn').addEventListener('click', async () => {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  const reg = await navigator.serviceWorker?.getRegistration();
  const body = I18N[currentLang].testBody;
  if (reg?.showNotification) {
    reg.showNotification('IbadahNote', { body, icon: 'icon-192.png' });
  } else {
    new Notification('IbadahNote', { body });
  }
});

// Bottom nav (5 tabs)
document.querySelectorAll('.nav-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    notifPanel.hidden = true;
    document.querySelectorAll('.nav-btn').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
    if (btn.dataset.tab === 'tab-statistics') renderStatistics();
  });
});

// Profile
const profile = JSON.parse(localStorage.getItem(PROFILE_KEY)) || { name: 'Mwumini', city: 'Dar es Salaam' };
const profileNameInput = document.getElementById('profileNameInput');
const citySelect = document.getElementById('citySelect');
profileNameInput.value = profile.name;
citySelect.value = profile.city;

function applyProfileUI() {
  document.getElementById('headerName').textContent = profile.name || 'Mwumini';
  document.getElementById('activeCityBadge').textContent = profile.city;
  updateQiblaFromCoords(CITY_COORDS[profile.city], profile.city);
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
  document.getElementById('todayScore').textContent = `${done} / 5 ${I18N[currentLang].prayersOf}`;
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
  notesList.innerHTML = notes.map((n) => `<li><strong>${n.date}:</strong> ${n.text}</li>`).join('');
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

// Qibla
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
});

function handleOrientation(e) {
  const heading = e.webkitCompassHeading ?? (typeof e.alpha === 'number' ? 360 - e.alpha : null);
  if (heading === null) return;
  const angle = (currentQiblaBearing - heading + 360) % 360;
  document.getElementById('qiblaNeedle').style.transform = `rotate(${angle}deg)`;
}

// Statistics
function renderStatistics() {
  let totalPrayers = 0;
  let totalTasbih = 0;
  const rows = [];

  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const keyDate = d.toISOString().slice(0, 10);
    const dayData = JSON.parse(localStorage.getItem(`ibadahnote_${keyDate}`)) || { prayers: {}, tasbih: 0 };
    const pCount = Object.values(dayData.prayers || {}).filter(Boolean).length;
    totalPrayers += pCount;
    totalTasbih += Number(dayData.tasbih || 0);
    rows.push(
      `<div class="weekly-row"><span>${keyDate}</span><strong>${pCount}/5 • ${dayData.tasbih || 0} ${I18N[currentLang].dhikr}</strong></div>`
    );
  }

  document.getElementById('statPrayers7').textContent = `${totalPrayers} / 35`;
  document.getElementById('statTasbih7').textContent = totalTasbih;
  document.getElementById('weeklyBreakdown').innerHTML = rows.join('');
}

// Export & Clear
document.getElementById('exportDataBtn').addEventListener('click', () => {
  const dump = { profile, notes: JSON.parse(localStorage.getItem(NOTES_KEY)) || [], today: state };
  const blob = new Blob([JSON.stringify(dump, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ibadahnote-backup-${TODAY}.json`;
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById('clearDataBtn').addEventListener('click', () => {
  if (!confirm('Reset IbadahNote data?')) return;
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
applyLanguage(currentLang);
renderNotes();
loadTimes(profile.city);