function getNow() {
  return new Date();
}

function toLocalDateKey(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getCurrentDateKey() {
  return toLocalDateKey(getNow());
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

let NOW = getNow();
let TODAY = getCurrentDateKey();
let STORAGE_KEY = `ibadahnote_${TODAY}`;
const PROFILE_KEY = 'ibadahnote_profile_v1';
const LANG_KEY = 'ibadahnote_lang_v1';
const SYNC_META_KEY = 'ibadahnote_sync_meta_v1';
const CUSTOM_DHIKR_KEY = 'ibadahnote_custom_dhikr_v1';

const LANGS = ['sw', 'en', 'ar'];
const DHIKR_ITEMS = [
  { id: 'subhanallah', labels: { sw: 'SubhanAllah', en: 'SubhanAllah', ar: 'سبحان الله' } },
  { id: 'alhamdulillah', labels: { sw: 'Alhamdulillah', en: 'Alhamdulillah', ar: 'الحمد لله' } },
  { id: 'allahu_akbar', labels: { sw: 'Allahu Akbar', en: 'Allahu Akbar', ar: 'الله أكبر' } },
  { id: 'astaghfirullah', labels: { sw: 'Astaghfirullah', en: 'Astaghfirullah', ar: 'أستغفر الله' } }
];
const DEFAULT_DHIKR_IDS = DHIKR_ITEMS.map((d) => d.id);
const DHIKR_LIST = DHIKR_ITEMS.map((d) => d.labels.en);

function resolveDhikrId(value) {
  const raw = String(value || '').trim();
  if (!raw) return 'subhanallah';
  const lower = raw.toLowerCase();

  const direct = DHIKR_ITEMS.find((d) => d.id === lower);
  if (direct) return direct.id;

  const byLabel = DHIKR_ITEMS.find(
    (d) =>
      d.labels.en.toLowerCase() === lower ||
      d.labels.sw.toLowerCase() === lower ||
      d.labels.ar === raw
  );
  if (byLabel) return byLabel.id;

  return raw;
}

function getDhikrLabel(idOrName, lang = currentLang) {
  const resolvedId = resolveDhikrId(idOrName);
  const found = DHIKR_ITEMS.find((d) => d.id === resolvedId);
  if (!found) return String(idOrName || '');
  return found.labels[lang] || found.labels.en;
}

const I18N = {
  sw: {
    code: 'SW', dir: 'ltr', locale: 'sw-TZ', salaam: 'Salaam', prayersOf: 'Sala', dhikr: 'Dhikr',
    nextPrayer: 'Sala Inayofuata', countdownPrefix: 'Imebaki', tomorrow: 'Kesho',
    todayPrayers: 'Sala za Leo', prayerTimes: 'Nyakati za Sala',
    calendarTitle: 'Kalenda ya Kiislamu',
    weekdays: ['J3', 'J4', 'J5', 'Al', 'Ij', 'Jm', 'Jp'],
    qiblaTitle: 'Mwelekeo wa Qibla', fromNorth: 'kutoka Kaskazini', enableCompass: 'Washa Sensor ya Simu (Compass)',
    compassActive: 'Sensor ya compass inafanya kazi.', compassUnavailable: 'Sensor haipatikani kwenye kifaa hiki.',
    tapCount: 'Gusa Kuhesabu', resetTasbih: 'Anza Upya',
    addDhikrPlaceholder: 'Dhikr nyingine (mf. La ilaha illallah)', addDhikrBtn: '+ Ongeza', dhikrExists: 'Dhikr hii tayari ipo.',
    statPrayers7: 'Jumla ya Sala (Siku 7)', statTasbih7: 'Jumla ya Dhikr (Siku 7)',
    weeklyTitle: 'Muhtasari wa Siku 7', profileTitle: 'Wasifu & Mipangilio', nameLabel: 'Jina Lako',
    cityLabel: 'Mji wa Nyakati za Sala & Qibla', saveProfile: 'Hifadhi Wasifu', dataTitle: 'Data ya App',
    appDataHint: 'Data huhifadhiwa kwanza kwenye kifaa chako. Unaweza kuhifadhi nakala, kuingiza, au kusawazisha.',
    exportJson: 'Export JSON', importJson: 'Import JSON', syncNow: 'Sync',
    clearData: 'Futa Data', resetConfirm: 'Unataka kufuta data zote za IbadahNote?', install: 'Install',
    notifTitle: 'Vikumbusho vya Sala', notifOff: 'Hali haijawashwa.', notifDenied: 'Ruhusa ilikataliwa kwenye browser.',
    notifEnabled: 'Vikumbusho vimewashwa.', enable: 'Washa', test: 'Jaribu',
    testBody: 'Ukumbusho wa majaribio kutoka IbadahNote.',
    syncLocal: 'Hifadhi ya ndani', syncCloud: 'Cloud sync', syncReady: 'Tayari', syncOffline: 'Offline',
    syncing: 'Inasawazisha...', lastSync: 'Mara ya mwisho', syncFailed: 'Imeshindwa • Imehifadhiwa ndani',
    offlineActive: 'Offline • Hifadhi ya ndani inatumika',
    exportedDays: 'Imepakua siku', importedDays: 'Imeingiza na kuunganisha siku', importFailed: 'Imeshindwa • Faili ya JSON si sahihi.',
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
    compassActive: 'Compass sensor active.', compassUnavailable: 'Sensor unavailable on this device.',
    tapCount: 'Tap to Count', resetTasbih: 'Reset',
    addDhikrPlaceholder: 'Custom dhikr (e.g. La ilaha illallah)', addDhikrBtn: '+ Add', dhikrExists: 'This dhikr already exists.',
    statPrayers7: 'Total Prayers (7 Days)', statTasbih7: 'Total Dhikr (7 Days)',
    weeklyTitle: '7-Day Summary', profileTitle: 'Profile & Settings', nameLabel: 'Your Name',
    cityLabel: 'City for Prayer Times & Qibla', saveProfile: 'Save Profile', dataTitle: 'App Data',
    appDataHint: 'Data is saved locally first. You can export a backup, import one, or sync.',
    exportJson: 'Export JSON', importJson: 'Import JSON', syncNow: 'Sync',
    clearData: 'Clear Data', resetConfirm: 'Reset IbadahNote data?', install: 'Install',
    notifTitle: 'Prayer Reminders', notifOff: 'Notifications are off.', notifDenied: 'Permission blocked in browser.',
    notifEnabled: 'Notifications enabled.', enable: 'Enable', test: 'Test',
    testBody: 'Test reminder from IbadahNote.',
    syncLocal: 'Local storage', syncCloud: 'Cloud sync', syncReady: 'Ready', syncOffline: 'Offline',
    syncing: 'Syncing...', lastSync: 'Last sync', syncFailed: 'Sync failed • Saved locally',
    offlineActive: 'Offline • Local storage active',
    exportedDays: 'Exported day(s)', importedDays: 'Imported & merged day(s)', importFailed: 'Import failed • Invalid JSON file.',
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
    compassActive: 'مستشعر البوصلة نشط.', compassUnavailable: 'المستشعر غير متوفر على هذا الجهاز.',
    tapCount: 'اضغط للعد', resetTasbih: 'إعادة ضبط',
    addDhikrPlaceholder: 'ذكر مخصص (مثلاً لا إله إلا الله)', addDhikrBtn: '+ إضافة', dhikrExists: 'هذا الذكر موجود بالفعل.',
    statPrayers7: 'مجموع الصلوات (7 أيام)', statTasbih7: 'مجموع الأذكار (7 أيام)',
    weeklyTitle: 'ملخص 7 أيام', profileTitle: 'الملف الشخصي والإعدادات', nameLabel: 'اسمك',
    cityLabel: 'المدينة لمواقيت الصلاة والقبلة', saveProfile: 'حفظ الملف', dataTitle: 'بيانات التطبيق',
    appDataHint: 'يتم حفظ البيانات محلياً أولاً. يمكنك تصدير نسخة احتياطية أو استيرادها أو مزامنتها.',
    exportJson: 'تصدير JSON', importJson: 'استيراد JSON', syncNow: 'مزامنة',
    clearData: 'حذف البيانات', resetConfirm: 'هل تريد إعادة تعيين بيانات IbadahNote؟', install: 'تثبيت',
    notifTitle: 'تذكيرات الصلاة', notifOff: 'التنبيهات متوقفة.', notifDenied: 'تم رفض الإذن من المتصفح.',
    notifEnabled: 'التنبيهات مفعلة.', enable: 'تفعيل', test: 'تجربة',
    testBody: 'تذكير تجريبي من IbadahNote.',
    syncLocal: 'التخزين المحلي', syncCloud: 'مزامنة سحابية', syncReady: 'جاهز', syncOffline: 'غير متصل',
    syncing: 'جارٍ المزامنة...', lastSync: 'آخر مزامنة', syncFailed: 'فشلت المزامنة • محفوظ محلياً',
    offlineActive: 'غير متصل • التخزين المحلي نشط',
    exportedDays: 'تم تصدير الأيام', importedDays: 'تم استيراد ودمج الأيام', importFailed: 'فشل الاستيراد • ملف JSON غير صالح.',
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

function getCustomDhikrList() {
  try {
    const parsed = JSON.parse(safeGetStorage(CUSTOM_DHIKR_KEY));
    if (!Array.isArray(parsed)) return [];
    const seen = new Set();
    return parsed
      .map((s) => String(s || '').trim())
      .filter((name) => {
        if (!name) return false;
        const resolved = resolveDhikrId(name);
        if (DEFAULT_DHIKR_IDS.includes(resolved)) return false;
        const key = name.toLowerCase();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
  } catch (_) {
    return [];
  }
}

function saveCustomDhikrList(list) {
  const seen = new Set();
  const unique = list
    .map((s) => String(s || '').trim())
    .filter((name) => {
      if (!name) return false;
      const resolved = resolveDhikrId(name);
      if (DEFAULT_DHIKR_IDS.includes(resolved)) return false;
      const key = name.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  safeSetStorage(CUSTOM_DHIKR_KEY, JSON.stringify(unique));
}

function getAllDhikrIds() {
  return [...DEFAULT_DHIKR_IDS, ...getCustomDhikrList()];
}

function getAllDhikrList() {
  return getAllDhikrIds();
}

function normalizeDayState(rawState) {
  const base = rawState && typeof rawState === 'object' ? rawState : {};
  const prayers = {
    fajr: Boolean(base.prayers?.fajr),
    dhuhr: Boolean(base.prayers?.dhuhr),
    asr: Boolean(base.prayers?.asr),
    maghrib: Boolean(base.prayers?.maghrib),
    isha: Boolean(base.prayers?.isha)
  };

  const customDhikr = getCustomDhikrList();
  const allIds = [...DEFAULT_DHIKR_IDS, ...customDhikr];

  const resolvedActive = resolveDhikrId(base.dhikr);
  const dhikr = allIds.includes(resolvedActive) ? resolvedActive : 'subhanallah';

  const tasbihByDhikr = {};
  DEFAULT_DHIKR_IDS.forEach((id) => {
    tasbihByDhikr[id] = 0;
  });
  customDhikr.forEach((name) => {
    tasbihByDhikr[name] = 0;
  });

  if (base.tasbihByDhikr && typeof base.tasbihByDhikr === 'object') {
    Object.entries(base.tasbihByDhikr).forEach(([key, count]) => {
      const targetId = resolveDhikrId(key);
      const val = Math.max(0, Number(count || 0));
      tasbihByDhikr[targetId] = Math.max(Number(tasbihByDhikr[targetId] || 0), val);
    });
  } else if (Number(base.tasbih || 0) > 0) {
    tasbihByDhikr[dhikr] = Math.max(0, Number(base.tasbih || 0));
  }

  return { prayers, dhikr, tasbihByDhikr };
}

function getDayTasbihTotal(dayData) {
  const normalized = normalizeDayState(dayData);
  return Object.values(normalized.tasbihByDhikr).reduce((sum, n) => sum + Number(n || 0), 0);
}

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}

let deferredPrompt = null;
const installBtn = document.getElementById('installBtn');
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  if (installBtn) installBtn.hidden = false;
});
installBtn?.addEventListener('click', async () => {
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
  if (document.getElementById('langCode')) document.getElementById('langCode').textContent = t.code;
  if (document.getElementById('salaamLabel')) document.getElementById('salaamLabel').textContent = t.salaam;
  if (document.getElementById('dhikrUnit')) document.getElementById('dhikrUnit').textContent = t.dhikr;
  if (document.getElementById('nextPrayerLabel')) document.getElementById('nextPrayerLabel').textContent = t.nextPrayer;
  if (document.getElementById('todayPrayersTitle')) document.getElementById('todayPrayersTitle').textContent = t.todayPrayers;
  if (document.getElementById('homeTimesTitle')) document.getElementById('homeTimesTitle').textContent = t.prayerTimes;
  if (document.getElementById('calendarTitle')) document.getElementById('calendarTitle').textContent = t.calendarTitle;
  if (document.getElementById('qiblaTitle')) document.getElementById('qiblaTitle').textContent = t.qiblaTitle;
  if (document.getElementById('fromNorthText')) document.getElementById('fromNorthText').textContent = t.fromNorth;
  if (document.getElementById('enableCompassText')) document.getElementById('enableCompassText').textContent = t.enableCompass;
  if (document.getElementById('tapText')) document.getElementById('tapText').textContent = t.tapCount;
  if (document.getElementById('resetTasbih')) document.getElementById('resetTasbih').textContent = t.resetTasbih;

  const customInput = document.getElementById('customDhikrInput');
  const addCustomBtn = document.getElementById('addCustomDhikrBtn');
  if (customInput) customInput.placeholder = t.addDhikrPlaceholder;
  if (addCustomBtn) addCustomBtn.textContent = t.addDhikrBtn;

  if (document.getElementById('statPrayersLabel')) document.getElementById('statPrayersLabel').textContent = t.statPrayers7;
  if (document.getElementById('statTasbihLabel')) document.getElementById('statTasbihLabel').textContent = t.statTasbih7;
  if (document.getElementById('weeklyTitle')) document.getElementById('weeklyTitle').textContent = t.weeklyTitle;
  if (document.getElementById('profileTitle')) document.getElementById('profileTitle').textContent = t.profileTitle;
  if (document.getElementById('nameLabel')) document.getElementById('nameLabel').textContent = t.nameLabel;
  if (document.getElementById('cityLabel')) document.getElementById('cityLabel').textContent = t.cityLabel;
  if (document.getElementById('saveProfileText')) document.getElementById('saveProfileText').textContent = t.saveProfile;
  if (document.getElementById('dataTitle')) document.getElementById('dataTitle').textContent = t.dataTitle;
  if (document.getElementById('appDataHint')) document.getElementById('appDataHint').textContent = t.appDataHint;
  if (document.getElementById('exportDataText')) document.getElementById('exportDataText').textContent = t.exportJson;
  if (document.getElementById('importDataText')) document.getElementById('importDataText').textContent = t.importJson;
  if (document.getElementById('syncNowText')) document.getElementById('syncNowText').textContent = t.syncNow;
  if (document.getElementById('clearDataText')) document.getElementById('clearDataText').textContent = t.clearData;
  if (document.getElementById('installText')) document.getElementById('installText').textContent = t.install;
  if (document.getElementById('notifTitle')) document.getElementById('notifTitle').textContent = t.notifTitle;
  if (document.getElementById('enableNotifBtn')) document.getElementById('enableNotifBtn').textContent = t.enable;
  if (document.getElementById('testNotifBtn')) document.getElementById('testNotifBtn').textContent = t.test;

  document.querySelectorAll('[data-nav]').forEach((el) => { el.textContent = t.nav[el.dataset.nav]; });
  document.querySelectorAll('[data-p-label]').forEach((el) => { el.textContent = t.prayers[el.dataset.pLabel]; });

  renderDhikrChips();
  renderSummary();
  renderNotifStatus();
  updateNextPrayerUI();
  renderCalendar();
  syncService.renderStatus();
}

document.getElementById('langBtn')?.addEventListener('click', () => {
  applyLanguage(LANGS[(LANGS.indexOf(currentLang) + 1) % LANGS.length]);
});

// Notification panel
const notifPanel = document.getElementById('notifPanel');
const notifBtn = document.getElementById('notifBtn');
const notifDot = document.getElementById('notifDot');

function renderNotifStatus() {
  const t = I18N[currentLang];
  const statusEl = document.getElementById('notifStatus');
  if (!statusEl) return;
  if (!('Notification' in window)) { statusEl.textContent = t.notifOff; if (notifDot) notifDot.hidden = true; return; }
  if (Notification.permission === 'granted') { statusEl.textContent = t.notifEnabled; if (notifDot) notifDot.hidden = true; }
  else if (Notification.permission === 'denied') { statusEl.textContent = t.notifDenied; if (notifDot) notifDot.hidden = false; }
  else { statusEl.textContent = t.notifOff; if (notifDot) notifDot.hidden = false; }
}

notifBtn?.addEventListener('click', () => {
  if (!notifPanel) return;
  const isOpen = !notifPanel.hidden;
  notifPanel.hidden = isOpen;
  notifBtn.setAttribute('aria-expanded', String(!isOpen));
});
document.getElementById('closeNotifBtn')?.addEventListener('click', () => {
  if (notifPanel) notifPanel.hidden = true;
  notifBtn?.setAttribute('aria-expanded', 'false');
});
document.getElementById('enableNotifBtn')?.addEventListener('click', async () => {
  if (!('Notification' in window)) return;
  await Notification.requestPermission();
  renderNotifStatus();
});
document.getElementById('testNotifBtn')?.addEventListener('click', async () => {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  const reg = await navigator.serviceWorker?.getRegistration();
  const body = I18N[currentLang].testBody;
  if (reg?.showNotification) reg.showNotification('IbadahNote', { body, icon: 'logo.png' });
  else new Notification('IbadahNote', { body });
});

// Bottom nav
document.querySelectorAll('.nav-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (notifPanel) notifPanel.hidden = true;
    document.querySelectorAll('.nav-btn').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab)?.classList.add('active');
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
  if (document.getElementById('headerName')) document.getElementById('headerName').textContent = profile.name || 'Mwumini';
  if (document.getElementById('activeCityBadge')) document.getElementById('activeCityBadge').textContent = profile.city || 'Dar es Salaam';
  if (profileNameInput) profileNameInput.value = profile.name || 'Mwumini';
  if (citySearchInput) {
    citySearchInput.value = profile.country
      ? `${profile.city}, ${profile.country}`
      : profile.city || 'Dar es Salaam';
  }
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

document.getElementById('saveProfileBtn')?.addEventListener('click', () => {
  profile.name = (profileNameInput?.value || '').trim() || 'Mwumini';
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
    loadTimes(profile.city, profile.country || 'Tanzania');
  }
});

// Daily state (auto-refreshes when calendar date rolls over)
let state = normalizeDayState(JSON.parse(safeGetStorage(STORAGE_KEY)));

function syncPrayerCheckboxesToState() {
  document.querySelectorAll('#prayerChecks input').forEach((input) => {
    input.checked = Boolean(state.prayers[input.dataset.prayer]);
  });
  renderDhikrChips();
}

function ensureCurrentDayState({ reRender = false } = {}) {
  const freshNow = getNow();
  const freshKey = toLocalDateKey(freshNow);
  NOW = freshNow;

  if (freshKey !== TODAY) {
    const prevKey = TODAY;
    TODAY = freshKey;
    STORAGE_KEY = `ibadahnote_${TODAY}`;
    state = normalizeDayState(JSON.parse(safeGetStorage(STORAGE_KEY)));
    if (selectedDateKey === prevKey) selectedDateKey = TODAY;
    calYear = NOW.getFullYear();
    calMonth = NOW.getMonth();
    syncPrayerCheckboxesToState();
    if (reRender) {
      renderSummary();
      renderCalendar();
    }
  }
}

function saveState() {
  ensureCurrentDayState();
  safeSetStorage(STORAGE_KEY, JSON.stringify(state));
  renderSummary();
  renderCalendar();
}

function renderSummary() {
  const done = Object.values(state.prayers).filter(Boolean).length;
  const totalToday = getDayTasbihTotal(state);
  const activeId = resolveDhikrId(state.dhikr);
  const currentDhikrCount = Number(state.tasbihByDhikr[activeId] || 0);

  if (document.getElementById('todayScore')) document.getElementById('todayScore').textContent = `${done} / 5 ${I18N[currentLang].prayersOf}`;
  if (document.getElementById('tasbihTotalToday')) document.getElementById('tasbihTotalToday').textContent = totalToday;
  if (document.getElementById('tasbihNumber')) document.getElementById('tasbihNumber').textContent = currentDhikrCount;
  if (document.getElementById('activeDhikrLabel')) document.getElementById('activeDhikrLabel').textContent = getDhikrLabel(activeId, currentLang);
}

document.querySelectorAll('#prayerChecks input').forEach((input) => {
  const key = input.dataset.prayer;
  input.checked = Boolean(state.prayers[key]);
  input.addEventListener('change', () => {
    ensureCurrentDayState();
    state.prayers[key] = input.checked;
    saveState();
  });
});

// Islamic Calendar Card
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

    return { day: toArabicDigits(rawDay), month, year: toArabicDigits(rawYear) };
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
  const dayData = normalizeDayState(JSON.parse(safeGetStorage(`ibadahnote_${key}`)));
  const pCount = Object.values(dayData.prayers || {}).filter(Boolean).length;
  const dayTasbihTotal = getDayTasbihTotal(dayData);
  const t = I18N[currentLang];
  const hijriFull = formatHijriFull(dateObj, currentLang);

  const el = document.getElementById('calSelectedDetail');
  if (el) {
    el.textContent = `${key} • ${hijriFull} • ${pCount}/5 ${t.prayersOf} • ${dayTasbihTotal} ${t.dhikr}`;
  }
}

function renderCalendar() {
  ensureCurrentDayState();
  const t = I18N[currentLang];
  const weekdaysEl = document.getElementById('calWeekdays');
  if (weekdaysEl) weekdaysEl.innerHTML = t.weekdays.map((d) => `<span>${d}</span>`).join('');

  const gregLabel = new Date(calYear, calMonth, 1).toLocaleDateString(t.locale, { month: 'long', year: 'numeric' });
  const gregSub = document.getElementById('calGregorianSub');
  if (gregSub) gregSub.textContent = gregLabel;

  const midDate = new Date(calYear, calMonth, 15);
  const hMid = getHijriParts(midDate, currentLang);
  const suffix = currentLang === 'ar' ? 'هـ' : 'AH';
  const monthLabelEl = document.getElementById('calMonthLabel');
  if (monthLabelEl) monthLabelEl.textContent = `${hMid.month} ${hMid.year} ${suffix}`;

  const firstDay = (new Date(calYear, calMonth, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push('<span class="cal-day empty"></span>');

  for (let d = 1; d <= daysInMonth; d++) {
    const key = formatDateKey(calYear, calMonth, d);
    const hDay = getHijriParts(new Date(calYear, calMonth, d), currentLang).day;
    const saved = JSON.parse(safeGetStorage(`ibadahnote_${key}`));
    const hasLog = saved && (Object.values(saved.prayers || {}).some(Boolean) || getDayTasbihTotal(saved) > 0);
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
  if (!grid) return;
  grid.innerHTML = cells.join('');
  grid.querySelectorAll('button[data-date]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedDateKey = btn.dataset.date;
      renderCalendar();
    });
  });

  renderCalendarDetail(selectedDateKey);
}

document.getElementById('prevMonthBtn')?.addEventListener('click', () => {
  calMonth -= 1;
  if (calMonth < 0) { calMonth = 11; calYear -= 1; }
  renderCalendar();
});
document.getElementById('nextMonthBtn')?.addEventListener('click', () => {
  calMonth += 1;
  if (calMonth > 11) { calMonth = 0; calYear += 1; }
  renderCalendar();
});

// Tasbih + Custom Dhikr
function renderDhikrChips() {
  const container = document.querySelector('.dhikr-pills');
  if (!container) return;
  const customList = getCustomDhikrList();
  const allIds = [...DEFAULT_DHIKR_IDS, ...customList];

  const activeId = resolveDhikrId(state.dhikr);
  if (!allIds.includes(activeId)) state.dhikr = 'subhanallah';
  else state.dhikr = activeId;

  container.innerHTML = allIds
    .map((id) => {
      const active = id === state.dhikr ? ' active' : '';
      const isCustom = customList.includes(id);
      const label = getDhikrLabel(id, currentLang);
      const removeBtn = isCustom
        ? ` <span class="dhikr-remove" data-remove-dhikr="${encodeURIComponent(id)}" title="Remove">×</span>`
        : '';
      return `<button type="button" class="dhikr-chip${active}" data-dhikr="${encodeURIComponent(id)}">${label}${removeBtn}</button>`;
    })
    .join('');

  container.querySelectorAll('.dhikr-chip').forEach((chip) => {
    chip.addEventListener('click', (e) => {
      const removeTarget = e.target.closest('[data-remove-dhikr]');
      if (removeTarget) {
        const nameToRemove = decodeURIComponent(removeTarget.dataset.removeDhikr);
        saveCustomDhikrList(getCustomDhikrList().filter((n) => n !== nameToRemove));
        delete state.tasbihByDhikr[nameToRemove];
        if (state.dhikr === nameToRemove) state.dhikr = 'subhanallah';
        saveState();
        renderDhikrChips();
        return;
      }
      ensureCurrentDayState();
      state.dhikr = decodeURIComponent(chip.dataset.dhikr);
      saveState();
      renderDhikrChips();
    });
  });
}

document.getElementById('addCustomDhikrBtn')?.addEventListener('click', () => {
  const input = document.getElementById('customDhikrInput');
  const name = (input?.value || '').trim();
  if (!name) return;

  const resolvedId = resolveDhikrId(name);
  const customList = getCustomDhikrList();
  const existsInDefault = DEFAULT_DHIKR_IDS.includes(resolvedId);
  const existsInCustom = customList.some((d) => d.toLowerCase() === name.toLowerCase());

  if (existsInDefault || existsInCustom) {
    alert(I18N[currentLang].dhikrExists);
    return;
  }

  saveCustomDhikrList([...customList, name]);
  state.dhikr = name;
  state.tasbihByDhikr[name] = Number(state.tasbihByDhikr[name] || 0);
  if (input) input.value = '';
  saveState();
  renderDhikrChips();
});

document.getElementById('tapTasbih')?.addEventListener('click', () => {
  ensureCurrentDayState();
  const activeId = resolveDhikrId(state.dhikr);
  state.dhikr = activeId;
  state.tasbihByDhikr[activeId] = Number(state.tasbihByDhikr[activeId] || 0) + 1;
  if (navigator.vibrate) navigator.vibrate(20);
  saveState();
});
document.getElementById('resetTasbih')?.addEventListener('click', () => {
  ensureCurrentDayState();
  const activeId = resolveDhikrId(state.dhikr);
  state.dhikr = activeId;
  state.tasbihByDhikr[activeId] = 0;
  saveState();
});

// Qibla
let currentQiblaBearing = 0;
let compassActive = false;

function calcQiblaBearing(lat, lon) {
  const toRad = (d) => (d * Math.PI) / 180;
  const toDeg = (r) => (r * 180) / Math.PI;
  const dLon = toRad(KAABA.lon - lon);
  const y = Math.sin(dLon) * Math.cos(toRad(KAABA.lat));
  const x = Math.cos(toRad(lat)) * Math.sin(toRad(KAABA.lat)) - Math.sin(toRad(lat)) * Math.cos(toRad(KAABA.lat)) * Math.cos(dLon);
  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}

function calcDistanceKm(lat, lon) {
  const toRad = (d) => (d * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(KAABA.lat - lat);
  const dLon = toRad(KAABA.lon - lon);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat)) * Math.cos(toRad(KAABA.lat)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function updateQiblaFromCoords(coords, statusText) {
  if (!coords || typeof coords.lat !== 'number' || typeof coords.lon !== 'number') return;
  currentQiblaBearing = calcQiblaBearing(coords.lat, coords.lon);
  const distKm = Math.round(calcDistanceKm(coords.lat, coords.lon));

  if (document.getElementById('qiblaBearing')) document.getElementById('qiblaBearing').textContent = `${currentQiblaBearing.toFixed(1)}°`;
  if (document.getElementById('qiblaStatus')) document.getElementById('qiblaStatus').textContent = statusText;
  const distEl = document.getElementById('qiblaDistance');
  if (distEl) distEl.textContent = `${distKm.toLocaleString()} km`;

  const needle = document.getElementById('qiblaNeedle');
  if (needle) needle.style.transform = `rotate(${currentQiblaBearing}deg)`;
}

function setCompassHint(msg) {
  const el = document.getElementById('compassHint');
  if (el) el.textContent = msg;
}

document.getElementById('enableCompassBtn')?.addEventListener('click', async () => {
  const t = I18N[currentLang];
  try {
    if (
      typeof DeviceOrientationEvent !== 'undefined' &&
      typeof DeviceOrientationEvent.requestPermission === 'function'
    ) {
      const perm = await DeviceOrientationEvent.requestPermission();
      if (perm !== 'granted') {
        setCompassHint(t.notifDenied);
        return;
      }
    }
    window.addEventListener('deviceorientationabsolute', handleOrientation, true);
    window.addEventListener('deviceorientation', handleOrientation, true);
    compassActive = true;
    setCompassHint(t.compassActive);
  } catch (_) {
    setCompassHint(t.compassUnavailable);
  }
});

document.getElementById('qiblaGpsBtn')?.addEventListener('click', () => {
  document.getElementById('useGpsBtn')?.click();
});

function handleOrientation(e) {
  if (!compassActive) return;
  const heading =
    typeof e.webkitCompassHeading === 'number'
      ? e.webkitCompassHeading
      : typeof e.alpha === 'number'
        ? (360 - e.alpha) % 360
        : null;
  if (heading === null || Number.isNaN(heading)) return;

  const dial = document.getElementById('qiblaDial');
  const needle = document.getElementById('qiblaNeedle');
  if (dial) dial.style.transform = `rotate(${-heading}deg)`;
  if (needle) needle.style.transform = `rotate(${currentQiblaBearing}deg)`;
}

// Statistics
function renderStatistics() {
  ensureCurrentDayState();
  let totalPrayers = 0, totalTasbih = 0;
  const rows = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const keyDate = toLocalDateKey(d);
    const dayData = normalizeDayState(JSON.parse(safeGetStorage(`ibadahnote_${keyDate}`)));
    const pCount = Object.values(dayData.prayers || {}).filter(Boolean).length;
    const dayTasbih = getDayTasbihTotal(dayData);
    totalPrayers += pCount;
    totalTasbih += dayTasbih;
    rows.push(`<div class="weekly-row"><span>${keyDate}</span><strong>${pCount}/5 • ${dayTasbih} ${I18N[currentLang].dhikr}</strong></div>`);
  }
  if (document.getElementById('statPrayers7')) document.getElementById('statPrayers7').textContent = `${totalPrayers} / 35`;
  if (document.getElementById('statTasbih7')) document.getElementById('statTasbih7').textContent = totalTasbih;
  if (document.getElementById('weeklyBreakdown')) document.getElementById('weeklyBreakdown').innerHTML = rows.join('');
}

// Backup (Export / Import) & Sync Architecture
function isDayLogKey(key) {
  return /^ibadahnote_\d{4}-\d{2}-\d{2}$/.test(key);
}

function collectAllDayLogs() {
  const days = {};
  try {
    Object.keys(localStorage).forEach((key) => {
      if (!isDayLogKey(key)) return;
      const dateKey = key.replace('ibadahnote_', '');
      days[dateKey] = normalizeDayState(JSON.parse(safeGetStorage(key)));
    });
  } catch (_) {}
  days[TODAY] = normalizeDayState(state);
  return days;
}

function mergeDayLogs(localDay, incomingDay) {
  const a = normalizeDayState(localDay);
  const b = normalizeDayState(incomingDay);

  const prayers = {
    fajr: Boolean(a.prayers.fajr || b.prayers.fajr),
    dhuhr: Boolean(a.prayers.dhuhr || b.prayers.dhuhr),
    asr: Boolean(a.prayers.asr || b.prayers.asr),
    maghrib: Boolean(a.prayers.maghrib || b.prayers.maghrib),
    isha: Boolean(a.prayers.isha || b.prayers.isha)
  };

  const tasbihByDhikr = {};
  const allKeys = new Set([
    ...getAllDhikrIds(),
    ...Object.keys(a.tasbihByDhikr || {}),
    ...Object.keys(b.tasbihByDhikr || {})
  ]);
  allKeys.forEach((name) => {
    const targetId = resolveDhikrId(name);
    const val = Math.max(Number(a.tasbihByDhikr[name] || 0), Number(b.tasbihByDhikr[name] || 0));
    tasbihByDhikr[targetId] = Math.max(Number(tasbihByDhikr[targetId] || 0), val);
  });

  return { prayers, dhikr: resolveDhikrId(b.dhikr || a.dhikr), tasbihByDhikr };
}

function buildBackupPayload() {
  return {
    app: 'IbadahNote',
    version: 2,
    exportedAt: new Date().toISOString(),
    profile: { ...profile },
    days: collectAllDayLogs()
  };
}

function applyImportedPayload(payload, { merge = true } = {}) {
  if (!payload || typeof payload !== 'object') throw new Error('Invalid backup');

  if (payload.profile && typeof payload.profile === 'object') {
    Object.assign(profile, {
      name: String(payload.profile.name || profile.name || 'Mwumini'),
      city: String(payload.profile.city || profile.city || 'Dar es Salaam'),
      country: String(payload.profile.country || profile.country || 'Tanzania'),
      lat: typeof payload.profile.lat === 'number' ? payload.profile.lat : profile.lat,
      lon: typeof payload.profile.lon === 'number' ? payload.profile.lon : profile.lon
    });
    safeSetStorage(PROFILE_KEY, JSON.stringify(profile));
  }

  const incomingDays =
    payload.days && typeof payload.days === 'object'
      ? payload.days
      : payload.today && typeof payload.today === 'object'
        ? { [TODAY]: payload.today }
        : {};

  let importedCount = 0;
  Object.entries(incomingDays).forEach(([dateKey, rawDay]) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) return;
    const storageKey = `ibadahnote_${dateKey}`;
    const existingRaw = JSON.parse(safeGetStorage(storageKey));
    const normalizedIncoming = normalizeDayState(rawDay);
    const finalDay = merge && existingRaw ? mergeDayLogs(existingRaw, normalizedIncoming) : normalizedIncoming;

    safeSetStorage(storageKey, JSON.stringify(finalDay));
    importedCount += 1;

    if (dateKey === TODAY) {
      state.prayers = finalDay.prayers;
      state.dhikr = finalDay.dhikr;
      state.tasbihByDhikr = finalDay.tasbihByDhikr;
      syncPrayerCheckboxesToState();
    }
  });

  applyProfileUI();
  renderSummary();
  renderCalendar();
  if (document.getElementById('tab-statistics')?.classList.contains('active')) renderStatistics();
  return importedCount;
}

const localSyncProvider = {
  name: 'local',
  async pull() { return null; },
  async push() { return { ok: true, mode: 'local' }; }
};

const syncService = {
  provider: localSyncProvider,
  isSyncing: false,
  getMeta() {
    try { return JSON.parse(safeGetStorage(SYNC_META_KEY)) || { lastSyncAt: null }; }
    catch (_) { return { lastSyncAt: null }; }
  },
  setMeta(meta) {
    safeSetStorage(SYNC_META_KEY, JSON.stringify(meta));
    this.renderStatus();
  },
  renderStatus(customMessage = '') {
    const el = document.getElementById('syncStatusText');
    if (!el) return;
    if (customMessage) { el.textContent = customMessage; return; }
    const t = I18N[currentLang];
    const meta = this.getMeta();
    const modeLabel = this.provider?.name === 'local' ? t.syncLocal : t.syncCloud;
    if (!meta.lastSyncAt) {
      el.textContent = `${modeLabel} • ${navigator.onLine ? t.syncReady : t.syncOffline}`;
      return;
    }
    const timeStr = new Date(meta.lastSyncAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    el.textContent = `${modeLabel} • ${t.lastSync} ${timeStr}`;
  },
  async syncNow() {
    if (this.isSyncing) return;
    const t = I18N[currentLang];
    this.isSyncing = true;
    this.renderStatus(t.syncing);
    try {
      const remotePayload = await this.provider.pull();
      if (remotePayload) applyImportedPayload(remotePayload, { merge: true });
      await this.provider.push(buildBackupPayload());
      this.setMeta({ lastSyncAt: new Date().toISOString() });
    } catch (_) {
      this.renderStatus(t.syncFailed);
    } finally {
      this.isSyncing = false;
    }
  }
};

document.getElementById('exportDataBtn')?.addEventListener('click', () => {
  const t = I18N[currentLang];
  const payload = buildBackupPayload();
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ibadahnote-backup-${TODAY}.json`;
  a.click();
  URL.revokeObjectURL(url);
  syncService.renderStatus(`${t.exportedDays}: ${Object.keys(payload.days).length}.`);
});

const importFileInput = document.getElementById('importFileInput');
document.getElementById('importDataBtn')?.addEventListener('click', () => importFileInput?.click());
importFileInput?.addEventListener('change', async (e) => {
  const t = I18N[currentLang];
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    const count = applyImportedPayload(parsed, { merge: true });
    syncService.renderStatus(`${t.importedDays}: ${count}.`);
  } catch (_) {
    syncService.renderStatus(t.importFailed);
  } finally {
    e.target.value = '';
  }
});

document.getElementById('syncNowBtn')?.addEventListener('click', () => syncService.syncNow());

document.getElementById('clearDataBtn')?.addEventListener('click', () => {
  if (!confirm(I18N[currentLang].resetConfirm)) return;
  try {
    Object.keys(localStorage)
      .filter((k) => k.startsWith('ibadahnote_'))
      .forEach((k) => localStorage.removeItem(k));
  } catch (_) {}
  location.reload();
});

window.addEventListener('online', () => syncService.renderStatus());
window.addEventListener('offline', () => syncService.renderStatus(I18N[currentLang].offlineActive));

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

const NOTIFIED_PRAYERS_KEY = 'ibadahnote_notified_prayers_v1';

function getNotifiedMap() {
  try {
    return JSON.parse(safeGetStorage(NOTIFIED_PRAYERS_KEY)) || {};
  } catch (_) {
    return {};
  }
}

function markPrayerNotified(slotKey) {
  const map = getNotifiedMap();
  map[slotKey] = Date.now();
  const todayPrefix = `${toLocalDateKey(new Date())}_`;
  const cleaned = Object.fromEntries(
    Object.entries(map).filter(([k]) => k.startsWith(todayPrefix))
  );
  safeSetStorage(NOTIFIED_PRAYERS_KEY, JSON.stringify(cleaned));
}

function sendPrayerNotification(id, raw) {
  const title = 'IbadahNote';
  const body = `${I18N[currentLang].prayers[id]} • ${raw}`;
  const slotKey = `${toLocalDateKey(new Date())}_${id}_${raw}`;

  navigator.serviceWorker?.getRegistration().then((reg) => {
    if (reg?.showNotification) {
      reg.showNotification(title, {
        body,
        icon: './ibadahnote-icon.png',
        badge: './ibadahnote-icon.png',
        tag: slotKey,
        renotify: false
      });
    } else {
      new Notification(title, { body, tag: slotKey });
    }
  }).catch(() => {});
}

function checkDuePrayerNotifications() {
  if (!latestTimings || !('Notification' in window) || Notification.permission !== 'granted') return;
  const now = new Date();
  const notified = getNotifiedMap();

  for (const [id, apiKey] of PRAYER_KEYS) {
    const rawMatch = String(latestTimings[apiKey] || '').match(/(\d{1,2}:\d{2})/);
    if (!rawMatch) continue;
    const raw = rawMatch[1].padStart(5, '0');
    const target = parsePrayerTimeToDate(raw, 0);
    if (!target) continue;

    const diffSec = Math.floor((now.getTime() - target.getTime()) / 1000);
    const slotKey = `${toLocalDateKey(now)}_${id}_${raw}`;
    if (diffSec >= 0 && diffSec <= 300 && !notified[slotKey]) {
      markPrayerNotified(slotKey);
      notifiedPrayerSlot = slotKey;
      sendPrayerNotification(id, raw);
    }
  }
}

function maybeNotifyPrayer(id, raw, targetDate) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  const slotKey = `${toLocalDateKey(new Date())}_${id}_${raw}`;
  const diffSec = Math.floor((targetDate.getTime() - Date.now()) / 1000);
  if (diffSec === 0 && notifiedPrayerSlot !== slotKey) {
    notifiedPrayerSlot = slotKey;
    markPrayerNotified(slotKey);
    sendPrayerNotification(id, raw);
  }
}

function updateNextPrayerUI() {
  ensureCurrentDayState({ reRender: true });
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
  if (document.getElementById('nextPrayerName')) document.getElementById('nextPrayerName').textContent = t.prayers[next.id];
  if (document.getElementById('nextPrayerTime')) document.getElementById('nextPrayerTime').textContent = next.raw;
  if (document.getElementById('nextPrayerCountdown')) {
    document.getElementById('nextPrayerCountdown').textContent =
      `${t.countdownPrefix} ${pad(h)}h ${pad(m)}m ${pad(s)}s${next.tomorrow ? ` (${t.tomorrow})` : ''}`;
  }

  maybeNotifyPrayer(next.id, next.raw, next.target);
  checkDuePrayerNotifications();
}

function findLatestCachedTimings(prefixes) {
  try {
    const matches = Object.keys(localStorage)
      .filter((key) => prefixes.some((p) => key.startsWith(p)))
      .sort()
      .reverse();
    for (const key of matches) {
      const parsed = JSON.parse(safeGetStorage(key));
      if (parsed?.timings) return parsed;
    }
  } catch (_) {}
  return null;
}

async function loadTimesByCoords(lat, lon, labelText = '') {
  const dayKey = getCurrentDateKey();
  const coordPrefix = `ibadahnote_times_coords_${lat.toFixed(2)}_${lon.toFixed(2)}_`;
  const cacheKey = `${coordPrefix}${dayKey}`;
  const cached = safeGetStorage(cacheKey);
  if (cached) {
    applyTimes(JSON.parse(cached));
  } else {
    const fallback = findLatestCachedTimings([coordPrefix, 'ibadahnote_times_']);
    if (fallback) applyTimes(fallback);
  }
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
  const preset = WORLD_PRESETS.find((c) => c.name.toLowerCase() === String(city || '').toLowerCase());
  const resolvedCountry = (country || preset?.country || 'Tanzania').trim();

  if ((typeof profile.lat !== 'number' || typeof profile.lon !== 'number') && preset) {
    profile.lat = preset.lat;
    profile.lon = preset.lon;
    profile.country = resolvedCountry;
    safeSetStorage(PROFILE_KEY, JSON.stringify(profile));
  }

  const dayKey = getCurrentDateKey();
  const cityPrefix = `ibadahnote_times_${city}_${resolvedCountry}_`;
  const cacheKey = `${cityPrefix}${dayKey}`;
  const cached = safeGetStorage(cacheKey);
  if (cached) {
    applyTimes(JSON.parse(cached));
  } else {
    const fallback = findLatestCachedTimings([cityPrefix, 'ibadahnote_times_coords_']);
    if (fallback) applyTimes(fallback);
  }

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

function applyTimes(data) {
  latestTimings = data.timings;
  ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'].forEach((p) => {
    const el = document.getElementById(`t-${p}`);
    if (el) el.textContent = data.timings[p];
  });
  updateNextPrayerUI();
}

const BootProgress = (() => {
  let value = 0;
  let finished = false;
  let finishScheduled = false;
  let stepTimers = [];
  const HOLD_AT_FULL_MS = 3000;

  function set(next) {
    if (finished) return;
    value = Math.max(value, Math.min(100, next));
    const fill = document.getElementById('boot-loader-fill');
    const bar = fill?.parentElement;
    if (fill) fill.style.width = `${value}%`;
    if (bar) bar.setAttribute('aria-valuenow', String(Math.round(value)));
  }

  function runSteps(steps = [
    [12, 220],
    [28, 480],
    [46, 760],
    [64, 1050],
    [82, 1350],
    [92, 1650]
  ]) {
    if (finished || finishScheduled) return;
    stepTimers.forEach((id) => clearTimeout(id));
    stepTimers = steps.map(([pct, delay]) =>
      setTimeout(() => {
        if (!finished && !finishScheduled) set(pct);
      }, delay)
    );
  }

  function finish() {
    if (finished || finishScheduled) return;
    finishScheduled = true;
    stepTimers.forEach((id) => clearTimeout(id));
    stepTimers = [];

    set(100);
    const fill = document.getElementById('boot-loader-fill');
    if (fill) fill.style.width = '100%';

    const loader = document.getElementById('boot-loader');
    if (!loader) {
      finished = true;
      return;
    }

    setTimeout(() => {
      loader.classList.add('is-done');
      finished = true;
    }, HOLD_AT_FULL_MS);
  }

  return { set, runSteps, finish };
})();

function startPrayerNotificationLoop() {
  clearInterval(window.__ibadahNextTimer);
  window.__ibadahNextTimer = setInterval(updateNextPrayerUI, 1000);
}

async function bootstrapApp() {
  BootProgress.runSteps();

  try {
    BootProgress.set(15);
    ensureCurrentDayState();
    const rawState = JSON.parse(safeGetStorage(STORAGE_KEY));
    const initialState = normalizeDayState(rawState);

    if (typeof applyDocumentDirectionAndTheme === 'function') {
      applyDocumentDirectionAndTheme(initialState);
    }

    await new Promise((r) => setTimeout(r, 400));
    BootProgress.set(45);
    applyProfileUI();
    applyLanguage(currentLang);
    renderDhikrChips();

    await new Promise((r) => setTimeout(r, 500));
    BootProgress.set(75);
    if (typeof registerServiceWorkerSafe === 'function') registerServiceWorkerSafe();
    checkDuePrayerNotifications();
    startPrayerNotificationLoop();

    if (typeof profile.lat === 'number' && typeof profile.lon === 'number') {
      loadTimesByCoords(profile.lat, profile.lon, profile.city).catch(() => {});
    } else {
      loadTimes(profile.city, profile.country || 'Tanzania').catch(() => {});
    }
  } finally {
    BootProgress.finish();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  bootstrapApp();
  setTimeout(() => BootProgress.finish(), 10000);
});

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    ensureCurrentDayState({ reRender: true });
    updateNextPrayerUI();
  }
});