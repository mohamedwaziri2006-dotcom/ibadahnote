// Mobile Navigation Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Prayer Times API (Aladhan)
const citySelect = document.getElementById('citySelect');

async function loadPrayerTimes(city) {
    try {
        const response = await fetch(
            `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(city)}&country=Tanzania&method=3`
        );
        const result = await response.json();

        if (result.code === 200) {
            const timings = result.data.timings;
            const dateInfo = result.data.date;

            document.getElementById('fajrTime').textContent = timings.Fajr;
            document.getElementById('sunriseTime').textContent = timings.Sunrise;
            document.getElementById('dhuhrTime').textContent = timings.Dhuhr;
            document.getElementById('asrTime').textContent = timings.Asr;
            document.getElementById('maghribTime').textContent = timings.Maghrib;
            document.getElementById('ishaTime').textContent = timings.Isha;

            document.getElementById('gregorianDate').textContent = dateInfo.readable;
            document.getElementById('hijriDate').textContent = 
                `${dateInfo.hijri.day} ${dateInfo.hijri.month.en} ${dateInfo.hijri.year} AH`;
        }
    } catch (error) {
        console.error('Imeshindwa kupata nyakati za sala:', error);
        document.getElementById('gregorianDate').textContent = 'Hakuna mtandao';
    }
}

citySelect.addEventListener('change', (e) => {
    loadPrayerTimes(e.target.value);
});

// Load Dar es Salaam by default
loadPrayerTimes(citySelect.value);

// Digital Tasbih Logic
let count = 0;
const countBtn = document.getElementById('countBtn');
const resetBtn = document.getElementById('resetBtn');
const tasbihCount = document.getElementById('tasbihCount');
const currentDhikr = document.getElementById('currentDhikr');
const dhikrMeaning = document.getElementById('dhikrMeaning');
const dhikrBtns = document.querySelectorAll('.dhikr-btn');

countBtn.addEventListener('click', () => {
    count++;
    tasbihCount.textContent = count;
    if (navigator.vibrate) {
        navigator.vibrate(25);
    }
});

resetBtn.addEventListener('click', () => {
    count = 0;
    tasbihCount.textContent = count;
});

dhikrBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        dhikrBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentDhikr.textContent = btn.dataset.dhikr;
        dhikrMeaning.textContent = btn.dataset.meaning;
        count = 0;
        tasbihCount.textContent = count;
    });
});