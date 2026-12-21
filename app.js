const NOW = new Date();

function toLocalDateKey(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function toArabicDigits(value) {
  const map = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return String(value).replace(/\d/g, (d) => map[Number(d)]);
}

function safeGetStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch (_) {
    return null;
  }
}

function safeSetStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (_) {}
}

const TODAY = toLocalDateKey(NOW);
const STORAGE_KEY = `ibadahnote_${TODAY}`;
const PROFILE_KEY = 'ibadahnote_profile_v1';
const LANG_KEY = 'ibadahnote_lang_v1';

const LANGS = ['sw', 'en', 'ar'];

const I18N = {
  sw: {
    code: 'SW', dir: 'ltr', locale: 'sw-TZ', salaam: 'Salaam', prayersOf: 'Sala', dhikr: 'Dhikr',
    nextPrayer: 'Sala Inayofuata', countdownPrefix: 'Imebaki', tomorrow: 'Kesho',
    todayPrayers: 'Sala za Leo', prayerTimes: 'Nyakati za Sala',
    calendarTitle: 'Kalenda ya Kiislamu',
    weekdays: ['J3', 'J4', 'J5', 'Al', 'Ij', 'Jm', 'Jp'],
    qiblaTitle: 'Mwelekeo wa Qibla', fromNorth: 'kutoka Kaskazini', enableCompass: 'Washa Sensor ya Simu (Compass)',
    tapCount: 'Gusa Kuhesabu', statPrayers7: 'Jumla ya Sala (Siku 7)', statTasbih7: 'Jumla ya Dhikr (Siku 7)',
    weeklyTitle: 'Muhtasari wa Siku 7', profileTitle: 'Wasifu & Mipangilio', nameLabel: 'Jina Lako',
    cityLabel: 'Mji wa Nyakati za Sala & Qibla', saveProfile: 'Hifadhi Wasifu', dataTitle: 'Data ya App',
    clearData: 'Futa Data', install: 'Install', notifTitle: 'Vikumbusho vya Sala',
    notifOff: 'Hali haijawashwa.', notifDenied: 'Ruhusa ilikataliwa kwenye browser.',
    notifEnabled: 'Vikumbusho vimewashwa.', enable: 'Washa', test: 'Jaribu',
    testBody: 'Ukumbusho wa majaribio kutoka IbadahNote.',
    nav: { home: 'Home', qibla: 'Qibla', tasbih: 'Tasbih', statistics: 'Statistics', profile: 'Profile' },
    prayers: { fajr: 'Alfajiri', dhuhr: 'Adhuhuri', asr: 'Alasiri', maghrib: 'Magharibi', isha: 'Isha' }
  },
  en: {
    code: 'EN', dir: 'ltr', locale: 'en-US', salaam: 'Salaam', prayersOf: 'Prayers', dhikr: 'Dhikr',
    nextPrayer: 'Next Prayer', countdownPrefix: 'In', tomorrow: 'Tomorrow',
    todayPrayers: "Today's Prayers", prayerTimes: 'Prayer Times',
    calendarTitle: 'Islamic Calendar',
    weekdays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    qiblaTitle: 'Qibla Direction', fromNorth: 'from North', enableCompass: 'Enable Phone Compass',
    tapCount: 'Tap to Count', statPrayers7: 'Total Prayers (7 Days)', statTasbih7: 'Total Dhikr (7 Days)',
    weeklyTitle: '7-Day Summary', profileTitle: 'Profile & Settings', nameLabel: 'Your Name',
    cityLabel: 'City for Prayer Times & Qibla', saveProfile: 'Save Profile', dataTitle: 'App Data',
    clearData: 'Clear Data', install: 'Install', notifTitle: 'Prayer Reminders',
    notifOff: 'Notifications are off.', notifDenied: 'Permission blocked in browser.',
    notifEnabled: 'Notifications enabled.', enable: 'Enable', test: 'Test',
    testBody: 'Test reminder from IbadahNote.',
    nav: { home: 'Home', qibla: 'Qibla', tasbih: 'Tasbih', statistics: 'Statistics', profile: 'Profile' },
    prayers: { fajr: 'Fajr', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha' }
  },
  ar: {
    code: 'AR', dir: 'rtl', locale: 'ar-SA', salaam: 'السلام', prayersOf: 'صلوات', dhikr: 'ذكر',
    nextPrayer: 'الصلاة القادمة', countdownPrefix: 'متبقي', tomorrow: 'غداً',
    todayPrayers: 'صلوات اليوم', prayerTimes: 'مواقيت الصلاة',
    calendarTitle: 'التقويم الهجري',
    weekdays: ['إث', 'ثل', 'أر', 'خم', 'جم', 'سب', 'أح'],
    qiblaTitle: 'اتجاه القبلة', fromNorth: 'من الشمال', enableCompass: 'تفعيل البوصلة',
    tapCount: 'اضغط للعد', statPrayers7: 'مجموع الصلوات (7 أيام)', statTasbih7: 'مجموع الأذكار (7 أيام)',
    weeklyTitle: 'ملخص 7 أيام', profileTitle: 'الملف الشخصي والإعدادات', nameLabel: 'اسمك',
    cityLabel: 'المدينة لمواقيت الصلاة والقبلة', saveProfile: 'حفظ الملف', dataTitle: 'بيانات التطبيق',
    clearData: 'حذف البيانات', install: 'تثبيت', notifTitle: 'تذكيرات الصلاة',
    notifOff: 'التنبيهات متوقفة.', notifDenied: 'تم رفض الإذن من المتصفح.',
    notifEnabled: 'التنبيهات مفعلة.', enable: 'تفعيل', test: 'تجربة',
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

const WORLD_PRESETS = [
  { name: 'Dar es Salaam', country: 'Tanzania', lat: -6.7924, lon: 39.2083 },
  { name: 'Dodoma', country: 'Tanzania', lat: -6.163, lon: 35.7516 },
  { name: 'Arusha', country: 'Tanzania', lat: -3.3869, lon: 36.683 },
  { name: 'Mwanza', country: 'Tanzania', lat: -2.5164, lon: 32.9175 },
  { name: 'Zanzibar', country: 'Tanzania', lat: -6.1659, lon: 39.2026 },
  { name: 'Mbeya', country: 'Tanzania', lat: -8.9094, lon: 33.4608 },
  { name: 'Makkah', country: 'Saudi Arabia', lat: 21.4225, lon: 39.8262 },
  { name: 'Madinah', country: 'Saudi Arabia', lat: 24.5247, lon: 39.5692 },
  { name: 'Nairobi', country: 'Kenya', lat: -1.2921, lon: 36.8219 },
  { name: 'Cairo', country: 'Egypt', lat: 30.0444, lon: 31.2357 },
  { name: 'Istanbul', country: 'Turkey', lat: 41.0082, lon: 28.9784 },
  { name: 'London', country: 'United Kingdom', lat: 51.5072, lon: -0.1276 },
  { name: 'Dubai', country: 'United Arab Emirates', lat: 25.2048, lon: 55.2708 }
];

const KAABA = { lat: 21.4225, lon: 39.8262 };

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}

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

let currentLang = safeGetStorage(LANG_KEY) || 'sw';
if (!I18N[currentLang]) currentLang = 'sw';

function applyLanguage(lang) {
  currentLang = lang;
  safeSetStorage(LANG_KEY, lang);
  const t = I18N[lang];

  document.documentElement.lang = lang;
  document.documentElement.dir = t.dir;
  document.getElementById('langCode').textContent = t.code;
  document.getElementById('salaamLabel').textContent = t.salaam;
  document.getElementById('dhikrUnit').textContent = t.dhikr;
  document.getElementById('nextPrayerLabel').textContent = t.nextPrayer;
  document.getElementById('todayPrayersTitle').textContent = t.todayPrayers;
  document.getElementById('homeTimesTitle').textContent = t.prayerTimes;
  document.getElementById('calendarTitle').textContent = t.calendarTitle;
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

  document.querySelectorAll('[data-nav]').forEach((el) => { el.textContent = t.nav[el.dataset.nav]; });
  document.querySelectorAll('[data-p-label]').forEach((el) => { el.textContent = t.prayers[el.dataset.pLabel]; });

  renderSummary();
  renderNotifStatus();
  updateNextPrayerUI();
  renderCalendar();
}

document.getElementById('langBtn').addEventListener('click', () => {
  applyLanguage(LANGS[(LANGS.indexOf(currentLang) + 1) % LANGS.length]);
});

// Notification panel
const notifPanel = document.getElementById('notifPanel');
const notifBtn = document.getElementById('notifBtn');
const notifDot = document.getElementById('notifDot');

function renderNotifStatus() {
  const t = I18N[currentLang];
  const statusEl = document.getElementById('notifStatus');
  if (!('Notification' in window)) { statusEl.textContent = t.notifOff; notifDot.hidden = true; return; }
  if (Notification.permission === 'granted') { statusEl.textContent = t.notifEnabled; notifDot.hidden = true; }
  else if (Notification.permission === 'denied') { statusEl.textContent = t.notifDenied; notifDot.hidden = false; }
  else { statusEl.textContent = t.notifOff; notifDot.hidden = false; }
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
  if (reg?.showNotification) reg.showNotification('IbadahNote', { body, icon: 'logo.png' });
  else new Notification('IbadahNote', { body });
});

// Bottom nav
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

// Mobile Navigation Toggle (optional legacy support)
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle?.addEventListener('click', () => navLinks?.classList.toggle('active'));
document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => navLinks?.classList.remove('active'));
});

// Profile + Global City Search + GPS
const profile = JSON.parse(safeGetStorage(PROFILE_KEY)) || {
  name: 'Mwumini',
  city: 'Dar es Salaam',
  country: 'Tanzania',
  lat: -6.7924,
  lon: 39.2083
};
const profileNameInput = document.getElementById('profileNameInput');
const citySearchInput = document.getElementById('citySearchInput');
const citySuggestionsEl = document.getElementById('citySuggestions');
const globalCitiesList = document.getElementById('globalCitiesList');

if (profileNameInput) profileNameInput.value = profile.name || 'Mwumini';
if (globalCitiesList) {
  globalCitiesList.innerHTML = WORLD_PRESETS
    .map((c) => `<option value="${c.name}, ${c.country}"></option>`)
    .join('');
}
if (citySearchInput) {
  citySearchInput.value = profile.country
    ? `${profile.city}, ${profile.country}`
    : profile.city || 'Dar es Salaam';
}

function applyProfileUI() {
  document.getElementById('headerName').textContent = profile.name || 'Mwumini';
  document.getElementById('activeCityBadge').textContent = profile.city || 'Dar es Salaam';
  const fallbackCoords =
    typeof profile.lat === 'number' && typeof profile.lon === 'number'
      ? { lat: profile.lat, lon: profile.lon }
      : CITY_COORDS[profile.city] || { lat: -6.7924, lon: 39.2083 };
  updateQiblaFromCoords(
    fallbackCoords,
    profile.country ? `${profile.city}, ${profile.country}` : profile.city
  );
}

async function searchGlobalCities(query) {
  const q = query.trim();
  if (q.length < 2 || !citySuggestionsEl) return;
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&limit=6&q=${encodeURIComponent(q)}`;
    const res = await fetch(url, { headers: { Accept: 'application/json' } });
    const items = await res.json();
    if (!Array.isArray(items) || items.length === 0) {
      citySuggestionsEl.hidden = true;
      return;
    }

    citySuggestionsEl.innerHTML = items
      .map((item) => {
        const parts = String(item.display_name || '').split(',');
        const shortName = parts[0]?.trim() || q;
        const country = parts[parts.length - 1]?.trim() || '';
        return `<button type="button" class="city-suggestion-item" data-city="${shortName}" data-country="${country}" data-lat="${item.lat}" data-lon="${item.lon}">${item.display_name}</button>`;
      })
      .join('');
    citySuggestionsEl.hidden = false;

    citySuggestionsEl.querySelectorAll('.city-suggestion-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        profile.city = btn.dataset.city;
        profile.country = btn.dataset.country;
        profile.lat = Number(btn.dataset.lat);
        profile.lon = Number(btn.dataset.lon);
        if (citySearchInput) {
          citySearchInput.value = profile.country ? `${profile.city}, ${profile.country}` : profile.city;
        }
        citySuggestionsEl.hidden = true;
        safeSetStorage(PROFILE_KEY, JSON.stringify(profile));
        applyProfileUI();
        loadTimesByCoords(
          profile.lat,
          profile.lon,
          `${profile.city}${profile.country ? `, ${profile.country}` : ''}`
        );
      });
    });
  } catch (_) {
    citySuggestionsEl.hidden = true;
  }
}

let citySearchTimer = null;
citySearchInput?.addEventListener('input', () => {
  clearTimeout(citySearchTimer);
  citySearchTimer = setTimeout(() => searchGlobalCities(citySearchInput.value), 350);
});

document.getElementById('useGpsBtn')?.addEventListener('click', () => {
  if (!navigator.geolocation) return;
  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      const { latitude: lat, longitude: lon } = pos.coords;
      profile.lat = lat;
      profile.lon = lon;
      try {
        const rev = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`);
        const data = await rev.json();
        const addr = data.address || {};
        profile.city = addr.city || addr.town || addr.village || addr.state || 'GPS Location';
        profile.country = addr.country || '';
      } catch (_) {
        profile.city = 'GPS Location';
        profile.country = '';
      }
      if (citySearchInput) {
        citySearchInput.value = profile.country ? `${profile.city}, ${profile.country}` : profile.city;
      }
      safeSetStorage(PROFILE_KEY, JSON.stringify(profile));
      applyProfileUI();
      loadTimesByCoords(lat, lon, profile.city);
    },
    () => {}
  );
});

document.getElementById('saveProfileBtn').addEventListener('click', () => {
  profile.name = profileNameInput.value.trim() || 'Mwumini';
  const typed = (citySearchInput?.value || '').trim();
  if (typed) {
    const [cityPart, countryPart] = typed.split(',').map((s) => s.trim());
    const preset = WORLD_PRESETS.find((c) => c.name.toLowerCase() === cityPart.toLowerCase());
    profile.city = cityPart || profile.city || 'Dar es Salaam';
    profile.country = countryPart || preset?.country || '';
    if (preset) {
      profile.lat = preset.lat;
      profile.lon = preset.lon;
    }
  }
  safeSetStorage(PROFILE_KEY, JSON.stringify(profile));
  applyProfileUI();
  if (typeof profile.lat === 'number' && typeof profile.lon === 'number') {
    loadTimesByCoords(profile.lat, profile.lon, profile.city);
  } else {
    loadTimes(profile.city, profile.country);
  }
});

// Daily state
const state = JSON.parse(safeGetStorage(STORAGE_KEY)) || {
  prayers: { fajr: false, dhuhr: false, asr: false, maghrib: false, isha: false },
  tasbih: 0,
  dhikr: 'SubhanAllah'
};

function saveState() {
  safeSetStorage(STORAGE_KEY, JSON.stringify(state));
  renderSummary();
  renderCalendar();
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
  input.addEventListener('change', () => { state.prayers[key] = input.checked; saveState(); });
});

// Islamic Calendar Card (Gregorian + Hijri with Arabic digits on all languages)
let calYear = NOW.getFullYear();
let calMonth = NOW.getMonth();
let selectedDateKey = TODAY;

function formatDateKey(y, m, day) {
  return `${y}-${String(m + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function getHijriParts(dateObj, lang) {
  const locale = lang === 'ar' ? 'ar-SA-u-ca-islamic-umalqura' : 'en-US-u-ca-islamic-umalqura';
  try {
    const dayFmt = new Intl.DateTimeFormat(locale, { day: 'numeric' });
    const monthFmt = new Intl.DateTimeFormat(locale, { month: 'long' });
    const yearFmt = new Intl.DateTimeFormat(locale, { year: 'numeric' });

    const normalize = (s) =>
      String(s).replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 1632)).replace(/[^\d]/g, '');

    const rawDay = normalize(dayFmt.format(dateObj));
    const rawYear = normalize(yearFmt.format(dateObj));
    const month = monthFmt.format(dateObj);

    return {
      day: toArabicDigits(rawDay),
      month,
      year: toArabicDigits(rawYear)
    };
  } catch (_) {
    return { day: '', month: 'Hijri', year: '' };
  }
}

function formatHijriFull(dateObj, lang) {
  const h = getHijriParts(dateObj, lang);
  const suffix = lang === 'ar' ? 'هـ' : 'AH';
  return `${h.day} ${h.month} ${h.year} ${suffix}`.trim();
}

function renderCalendarDetail(key) {
  const [y, m, d] = key.split('-').map(Number);
  const dateObj = new Date(y, m - 1, d);
  const dayData = JSON.parse(safeGetStorage(`ibadahnote_${key}`)) || { prayers: {}, tasbih: 0 };
  const pCount = Object.values(dayData.prayers || {}).filter(Boolean).length;
  const t = I18N[currentLang];
  const hijriFull = formatHijriFull(dateObj, currentLang);

  document.getElementById('calSelectedDetail').textContent =
    `${key} • ${hijriFull} • ${pCount}/5 ${t.prayersOf} • ${dayData.tasbih || 0} ${t.dhikr}`;
}

function renderCalendar() {
  const t = I18N[currentLang];
  document.getElementById('calWeekdays').innerHTML = t.weekdays.map((d) => `<span>${d}</span>`).join('');

  const gregLabel = new Date(calYear, calMonth, 1).toLocaleDateString(t.locale, {
    month: 'long',
    year: 'numeric'
  });
  const gregSub = document.getElementById('calGregorianSub');
  if (gregSub) gregSub.textContent = gregLabel;

  const midDate = new Date(calYear, calMonth, 15);
  const hMid = getHijriParts(midDate, currentLang);
  const suffix = currentLang === 'ar' ? 'هـ' : 'AH';
  document.getElementById('calMonthLabel').textContent = `${hMid.month} ${hMid.year} ${suffix}`;

  const firstDay = (new Date(calYear, calMonth, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push('<span class="cal-day empty"></span>');

  for (let d = 1; d <= daysInMonth; d++) {
    const key = formatDateKey(calYear, calMonth, d);
    const hDay = getHijriParts(new Date(calYear, calMonth, d), currentLang).day;
    const saved = JSON.parse(safeGetStorage(`ibadahnote_${key}`));
    const hasLog = saved && (Object.values(saved.prayers || {}).some(Boolean) || Number(saved.tasbih || 0) > 0);
    const classes = ['cal-day'];
    if (hasLog) classes.push('has-log');
    if (key === TODAY) classes.push('today');
    if (key === selectedDateKey) classes.push('selected');

    cells.push(`
      <button type="button" class="${classes.join(' ')}" data-date="${key}">
        <span class="cal-day-g">${d}</span>
        <span class="cal-day-h">${hDay}</span>
      </button>
    `);
  }

  const grid = document.getElementById('calGrid');
  grid.innerHTML = cells.join('');
  grid.querySelectorAll('button[data-date]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedDateKey = btn.dataset.date;
      renderCalendar();
    });
  });

  renderCalendarDetail(selectedDateKey);
}

document.getElementById('prevMonthBtn').addEventListener('click', () => {
  calMonth -= 1;
  if (calMonth < 0) { calMonth = 11; calYear -= 1; }
  renderCalendar();
});
document.getElementById('nextMonthBtn').addEventListener('click', () => {
  calMonth += 1;
  if (calMonth > 11) { calMonth = 0; calYear += 1; }
  renderCalendar();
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
document.getElementById('resetTasbih').addEventListener('click', () => { state.tasbih = 0; saveState(); });

// Qibla
let currentQiblaBearing = 0;
function calcQiblaBearing(lat, lon) {
  const toRad = (d) => (d * Math.PI) / 180;
  const toDeg = (r) => (r * 180) / Math.PI;
  const dLon = toRad(KAABA.lon - lon);
  const y = Math.sin(dLon) * Math.cos(toRad(KAABA.lat));
  const x = Math.cos(toRad(lat)) * Math.sin(toRad(KAABA.lat)) - Math.sin(toRad(lat)) * Math.cos(toRad(KAABA.lat)) * Math.cos(dLon);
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
  let totalPrayers = 0, totalTasbih = 0;
  const rows = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const keyDate = toLocalDateKey(d);
    const dayData = JSON.parse(safeGetStorage(`ibadahnote_${keyDate}`)) || { prayers: {}, tasbih: 0 };
    const pCount = Object.values(dayData.prayers || {}).filter(Boolean).length;
    totalPrayers += pCount;
    totalTasbih += Number(dayData.tasbih || 0);
    rows.push(`<div class="weekly-row"><span>${keyDate}</span><strong>${pCount}/5 • ${dayData.tasbih || 0} ${I18N[currentLang].dhikr}</strong></div>`);
  }
  document.getElementById('statPrayers7').textContent = `${totalPrayers} / 35`;
  document.getElementById('statTasbih7').textContent = totalTasbih;
  document.getElementById('weeklyBreakdown').innerHTML = rows.join('');
}

// Export & Clear
document.getElementById('exportDataBtn').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify({ profile, today: state }, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ibadahnote-backup-${TODAY}.json`;
  a.click();
  URL.revokeObjectURL(url);
});
document.getElementById('clearDataBtn').addEventListener('click', () => {
  if (!confirm('Reset IbadahNote data?')) return;
  try {
    Object.keys(localStorage).filter((k) => k.startsWith('ibadahnote_')).forEach((k) => localStorage.removeItem(k));
  } catch (_) {}
  location.reload();
});

// Prayer times + Next Prayer live countdown
let latestTimings = null;
let notifiedPrayerSlot = null;
const PRAYER_KEYS = [
  ['fajr', 'Fajr'],
  ['dhuhr', 'Dhuhr'],
  ['asr', 'Asr'],
  ['maghrib', 'Maghrib'],
  ['isha', 'Isha']
];

function parsePrayerTimeToDate(rawTime, dayOffset = 0) {
  const match = String(rawTime || '').match(/(\d{1,2}):(\d{2})/);
  if (!match) return null;
  const target = new Date();
  target.setDate(target.getDate() + dayOffset);
  target.setHours(Number(match[1]), Number(match[2]), 0, 0);
  return target;
}

function maybeNotifyPrayer(id, raw, targetDate) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  const slotKey = `${toLocalDateKey(new Date())}_${id}_${raw}`;
  const diffSec = Math.floor((targetDate.getTime() - Date.now()) / 1000);
  if (diffSec === 0 && notifiedPrayerSlot !== slotKey) {
    notifiedPrayerSlot = slotKey;
    const title = 'IbadahNote';
    const body = `${I18N[currentLang].prayers[id]} • ${raw}`;
    navigator.serviceWorker?.getRegistration().then((reg) => {
      if (reg?.showNotification) reg.showNotification(title, { body, icon: 'logo.png' });
      else new Notification(title, { body });
    }).catch(() => {});
  }
}

function updateNextPrayerUI() {
  if (!latestTimings) return;
  const now = new Date();
  const t = I18N[currentLang];

  let next = null;
  for (const [id, apiKey] of PRAYER_KEYS) {
    const rawMatch = String(latestTimings[apiKey] || '').match(/(\d{1,2}:\d{2})/);
    const raw = rawMatch ? rawMatch[1].padStart(5, '0') : '';
    const target = parsePrayerTimeToDate(raw, 0);
    if (!target) continue;
    if (target > now) {
      next = { id, raw, target, tomorrow: false };
      break;
    }
  }

  if (!next) {
    const rawMatch = String(latestTimings.Fajr || '05:00').match(/(\d{1,2}:\d{2})/);
    const raw = rawMatch ? rawMatch[1].padStart(5, '0') : '05:00';
    const target = parsePrayerTimeToDate(raw, 1);
    if (!target) return;
    next = { id: 'fajr', raw, target, tomorrow: true };
  }

  const diffMs = Math.max(0, next.target.getTime() - now.getTime());
  const totalSec = Math.floor(diffMs / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;

  const pad = (n) => String(n).padStart(2, '0');
  document.getElementById('nextPrayerName').textContent = t.prayers[next.id];
  document.getElementById('nextPrayerTime').textContent = next.raw;
  document.getElementById('nextPrayerCountdown').textContent =
    `${t.countdownPrefix} ${pad(h)}h ${pad(m)}m ${pad(s)}s${next.tomorrow ? ` (${t.tomorrow})` : ''}`;

  maybeNotifyPrayer(next.id, next.raw, next.target);
}

async function loadTimesByCoords(lat, lon, labelText = '') {
  const cacheKey = `ibadahnote_times_coords_${lat.toFixed(2)}_${lon.toFixed(2)}`;
  const cached = safeGetStorage(cacheKey);
  if (cached) applyTimes(JSON.parse(cached));
  try {
    const res = await fetch(`https://api.aladhan.com/v1/timings?latitude=${lat}&longitude=${lon}&method=3`);
    const data = await res.json();
    if (data.code === 200) {
      safeSetStorage(cacheKey, JSON.stringify(data.data));
      applyTimes(data.data);
      updateQiblaFromCoords({ lat, lon }, labelText || `${lat.toFixed(2)}, ${lon.toFixed(2)}`);
    }
  } catch (_) {}
}

async function loadTimes(city, country = '') {
  const cacheKey = `ibadahnote_times_${city}_${country || 'world'}`;
  const cached = safeGetStorage(cacheKey);
  if (cached) applyTimes(JSON.parse(cached));
  try {
    const query = country
      ? `city=${encodeURIComponent(city)}&country=${encodeURIComponent(country)}&method=3`
      : `city=${encodeURIComponent(city)}&method=3`;
    const res = await fetch(`https://api.aladhan.com/v1/timingsByCity?${query}`);
    const data = await res.json();
    if (data.code === 200) {
      safeSetStorage(cacheKey, JSON.stringify(data.data));
      applyTimes(data.data);
    }
  } catch (_) {}
}

function applyTimes(data) {
  latestTimings = data.timings;
  ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'].forEach((p) => {
    const el = document.getElementById(`t-${p}`);
    if (el) el.textContent = data.timings[p];
  });
  updateNextPrayerUI();
}

applyProfileUI();
applyLanguage(currentLang);
if (typeof profile.lat === 'number' && typeof profile.lon === 'number') {
  loadTimesByCoords(profile.lat, profile.lon, profile.city);
} else {
  loadTimes(profile.city, profile.country);
}
clearInterval(window.__ibadahNextTimer);
window.__ibadahNextTimer = setInterval(updateNextPrayerUI, 1000);
async function loadTimes(city, country = '') {
  const preset = WORLD_PRESETS.find(
    (c) => c.name.toLowerCase() === String(city || '').toLowerCase()
  );
  const resolvedCountry = (country || preset?.country || 'Tanzania').trim();

  if (
    (typeof profile.lat !== 'number' || typeof profile.lon !== 'number') &&
    preset
  ) {
    profile.lat = preset.lat;
    profile.lon = preset.lon;
    profile.country = resolvedCountry;
    safeSetStorage(PROFILE_KEY, JSON.stringify(profile));
  }

  const cacheKey = `ibadahnote_times_${city}_${resolvedCountry}`;
  const cached = safeGetStorage(cacheKey);
  if (cached) applyTimes(JSON.parse(cached));

  try {
    const query = `city=${encodeURIComponent(city)}&country=${encodeURIComponent(resolvedCountry)}&method=3`;
    const res = await fetch(`https://api.aladhan.com/v1/timingsByCity?${query}`);
    const data = await res.json();
    if (data.code === 200) {
      safeSetStorage(cacheKey, JSON.stringify(data.data));
      applyTimes(data.data);
    }
  } catch (_) {}
}
applyProfileUI();
applyLanguage(currentLang);
if (typeof profile.lat === 'number' && typeof profile.lon === 'number') {
  loadTimesByCoords(profile.lat, profile.lon, profile.city);
} else {
  loadTimes(profile.city, profile.country || 'Tanzania');
}