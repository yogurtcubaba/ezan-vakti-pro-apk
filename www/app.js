// ==========================================================
// Ezan Vakti Pro - Android Arka Plan Bildirimli Tam Sürüm
// ==========================================================

const CITIES = [
  { name: "Silifke, Mersin", lat: 36.3778, lng: 33.9344, tz: 3 },
  { name: "Mersin (Merkez)", lat: 36.8121, lng: 34.6415, tz: 3 },
  { name: "Tarsus, Mersin", lat: 36.9164, lng: 34.8950, tz: 3 },
  { name: "Erdemli, Mersin", lat: 36.6050, lng: 34.3072, tz: 3 },
  { name: "Anamur, Mersin", lat: 36.0756, lng: 32.8369, tz: 3 },
  { name: "Mut, Mersin", lat: 36.6458, lng: 33.4383, tz: 3 },
  { name: "Gülnar, Mersin", lat: 36.3414, lng: 33.4008, tz: 3 },
  { name: "Bozyazı, Mersin", lat: 36.1011, lng: 32.9669, tz: 3 },
  { name: "Aydıncık, Mersin", lat: 36.1439, lng: 33.3264, tz: 3 },
  { name: "Çamlıyayla, Mersin", lat: 37.1678, lng: 34.6025, tz: 3 },
  { name: "Antalya", lat: 36.8969, lng: 30.7133, tz: 3 },
  { name: "Alanya, Antalya", lat: 36.5444, lng: 31.9954, tz: 3 },
  { name: "Tosmur / Alanya, Antalya", lat: 36.5560, lng: 32.0440, tz: 3 },
  { name: "Manavgat, Antalya", lat: 36.7867, lng: 31.4431, tz: 3 },
  { name: "Serik, Antalya", lat: 36.9164, lng: 31.1014, tz: 3 },
  { name: "Gazipaşa, Antalya", lat: 36.2697, lng: 32.3167, tz: 3 },
  { name: "Kemer, Antalya", lat: 36.6028, lng: 30.5597, tz: 3 },
  { name: "Kumluca, Antalya", lat: 36.3703, lng: 30.2869, tz: 3 },
  { name: "Finike, Antalya", lat: 36.2989, lng: 30.1489, tz: 3 },
  { name: "Kaş, Antalya", lat: 36.2019, lng: 29.6378, tz: 3 },
  { name: "Demre, Antalya", lat: 36.2447, lng: 29.9850, tz: 3 },
  { name: "Elmalı, Antalya", lat: 36.7356, lng: 29.9183, tz: 3 },
  { name: "Korkuteli, Antalya", lat: 37.0644, lng: 30.1956, tz: 3 },
  { name: "Adana", lat: 37.0000, lng: 35.3213, tz: 3 },
  { name: "Adıyaman", lat: 37.7648, lng: 38.2786, tz: 3 },
  { name: "Afyonkarahisar", lat: 38.7507, lng: 30.5567, tz: 3 },
  { name: "Ağrı", lat: 39.7191, lng: 43.0503, tz: 3 },
  { name: "Aksaray", lat: 38.3687, lng: 34.0370, tz: 3 },
  { name: "Amasya", lat: 40.6499, lng: 35.8353, tz: 3 },
  { name: "Ankara", lat: 39.9334, lng: 32.8597, tz: 3 },
  { name: "Ardahan", lat: 41.1105, lng: 42.7022, tz: 3 },
  { name: "Artvin", lat: 41.1828, lng: 41.8183, tz: 3 },
  { name: "Aydın", lat: 37.8444, lng: 27.8458, tz: 3 },
  { name: "Balıkesir", lat: 39.6484, lng: 27.8826, tz: 3 },
  { name: "Bartın", lat: 41.6344, lng: 32.3375, tz: 3 },
  { name: "Batman", lat: 37.8812, lng: 41.1351, tz: 3 },
  { name: "Bayburt", lat: 40.2552, lng: 40.2249, tz: 3 },
  { name: "Bilecik", lat: 40.1426, lng: 29.9793, tz: 3 },
  { name: "Bingöl", lat: 38.8855, lng: 40.4966, tz: 3 },
  { name: "Bitlis", lat: 38.4006, lng: 42.1095, tz: 3 },
  { name: "Bolu", lat: 40.7360, lng: 31.6061, tz: 3 },
  { name: "Burdur", lat: 37.7203, lng: 30.2908, tz: 3 },
  { name: "Bursa", lat: 40.1885, lng: 29.0610, tz: 3 },
  { name: "Çanakkale", lat: 40.1553, lng: 26.4142, tz: 3 },
  { name: "Çankırı", lat: 40.6013, lng: 33.6134, tz: 3 },
  { name: "Çorum", lat: 40.5506, lng: 34.9556, tz: 3 },
  { name: "Denizli", lat: 37.7765, lng: 29.0864, tz: 3 },
  { name: "Diyarbakır", lat: 37.9144, lng: 40.2306, tz: 3 },
  { name: "Düzce", lat: 40.8438, lng: 31.1565, tz: 3 },
  { name: "Edirne", lat: 41.6771, lng: 26.5557, tz: 3 },
  { name: "Elazığ", lat: 38.6810, lng: 39.2264, tz: 3 },
  { name: "Erzincan", lat: 39.7500, lng: 39.5000, tz: 3 },
  { name: "Erzurum", lat: 39.9055, lng: 41.2658, tz: 3 },
  { name: "Eskişehir", lat: 39.7767, lng: 30.5206, tz: 3 },
  { name: "Gaziantep", lat: 37.0662, lng: 37.3833, tz: 3 },
  { name: "Giresun", lat: 40.9128, lng: 38.3895, tz: 3 },
  { name: "Gümüşhane", lat: 40.4603, lng: 39.4814, tz: 3 },
  { name: "Hakkari", lat: 37.5833, lng: 43.7333, tz: 3 },
  { name: "Hatay", lat: 36.2023, lng: 36.1613, tz: 3 },
  { name: "Iğdır", lat: 39.9167, lng: 44.0333, tz: 3 },
  { name: "Isparta", lat: 37.7648, lng: 30.5566, tz: 3 },
  { name: "İstanbul", lat: 41.0082, lng: 28.9784, tz: 3 },
  { name: "İzmir", lat: 38.4237, lng: 27.1428, tz: 3 },
  { name: "Kahramanmaraş", lat: 37.5753, lng: 36.9228, tz: 3 },
  { name: "Karabük", lat: 41.2061, lng: 32.6204, tz: 3 },
  { name: "Karaman", lat: 37.1759, lng: 33.2287, tz: 3 },
  { name: "Kars", lat: 40.6013, lng: 43.0975, tz: 3 },
  { name: "Kastamonu", lat: 41.3887, lng: 33.7827, tz: 3 },
  { name: "Kayseri", lat: 38.7205, lng: 35.4826, tz: 3 },
  { name: "Kırıkkale", lat: 39.8468, lng: 33.5153, tz: 3 },
  { name: "Kırklareli", lat: 41.7333, lng: 27.2167, tz: 3 },
  { name: "Kırşehir", lat: 39.1425, lng: 34.1709, tz: 3 },
  { name: "Kilis", lat: 36.7184, lng: 37.1212, tz: 3 },
  { name: "Kocaeli", lat: 40.7654, lng: 29.9408, tz: 3 },
  { name: "Konya", lat: 37.8746, lng: 32.4932, tz: 3 },
  { name: "Kütahya", lat: 39.4167, lng: 29.9833, tz: 3 },
  { name: "Malatya", lat: 38.3552, lng: 38.3095, tz: 3 },
  { name: "Manisa", lat: 38.6191, lng: 27.4289, tz: 3 },
  { name: "Mardin", lat: 37.3122, lng: 40.7350, tz: 3 },
  { name: "Muğla", lat: 37.2153, lng: 28.3636, tz: 3 },
  { name: "Muş", lat: 38.7432, lng: 41.5064, tz: 3 },
  { name: "Nevşehir", lat: 38.6939, lng: 34.6857, tz: 3 },
  { name: "Niğde", lat: 37.9667, lng: 34.6833, tz: 3 },
  { name: "Ordu", lat: 40.9839, lng: 37.8764, tz: 3 },
  { name: "Osmaniye", lat: 37.0742, lng: 36.2475, tz: 3 },
  { name: "Rize", lat: 41.0201, lng: 40.5234, tz: 3 },
  { name: "Sakarya", lat: 40.7569, lng: 30.3781, tz: 3 },
  { name: "Samsun", lat: 41.2867, lng: 36.3300, tz: 3 },
  { name: "Siirt", lat: 37.9333, lng: 41.9500, tz: 3 },
  { name: "Sinop", lat: 42.0231, lng: 35.1531, tz: 3 },
  { name: "Sivas", lat: 39.7477, lng: 37.0179, tz: 3 },
  { name: "Şanlıurfa", lat: 37.1591, lng: 38.7969, tz: 3 },
  { name: "Şırnak", lat: 37.4187, lng: 42.4918, tz: 3 },
  { name: "Tekirdağ", lat: 40.9781, lng: 27.5117, tz: 3 },
  { name: "Tokat", lat: 40.3167, lng: 36.5500, tz: 3 },
  { name: "Trabzon", lat: 41.0027, lng: 39.7168, tz: 3 },
  { name: "Tunceli", lat: 39.1079, lng: 39.5401, tz: 3 },
  { name: "Uşak", lat: 38.6823, lng: 29.4082, tz: 3 },
  { name: "Van", lat: 38.4891, lng: 43.4089, tz: 3 },
  { name: "Yalova", lat: 40.6500, lng: 29.2667, tz: 3 },
  { name: "Yozgat", lat: 39.8181, lng: 34.8147, tz: 3 },
  { name: "Zonguldak", lat: 41.4564, lng: 31.7987, tz: 3 },
  { name: "Mekke", lat: 21.4225, lng: 39.8262, tz: 3 },
  { name: "Medine", lat: 24.4672, lng: 39.6024, tz: 3 }
];

const PRAYER_META = [
  { key: "fajr", label: "İmsak" },
  { key: "sunrise", label: "Güneş" },
  { key: "dhuhr", label: "Öğle" },
  { key: "asr", label: "İkindi" },
  { key: "maghrib", label: "Akşam" },
  { key: "isha", label: "Yatsı" }
];

const SOUND_PROFILES = {
  ezan_saba: {
    channelId: "ezan_kanal_saba_v1",
    channelName: "Ezan - Saba Makamı",
    rawSound: "ezan_saba",
    notes: [
      { f: 293.66, d: 0.85, t: 0.0 },
      { f: 329.63, d: 0.75, t: 0.9 },
      { f: 349.23, d: 1.35, t: 1.7 },
      { f: 329.63, d: 0.65, t: 3.1 },
      { f: 293.66, d: 1.50, t: 3.8 }
    ]
  },
  ezan_hicaz: {
    channelId: "ezan_kanal_hicaz_v1",
    channelName: "Ezan - Hicaz Makamı",
    rawSound: "ezan_hicaz",
    notes: [
      { f: 293.66, d: 0.80, t: 0.0 },
      { f: 311.13, d: 0.75, t: 0.85 },
      { f: 369.99, d: 1.30, t: 1.65 },
      { f: 392.00, d: 1.10, t: 3.00 },
      { f: 293.66, d: 1.50, t: 4.20 }
    ]
  },
  huzur_ney: {
    channelId: "ezan_kanal_ney_v1",
    channelName: "Ezan - Ney Melodisi",
    rawSound: "huzur_ney",
    notes: [
      { f: 440.00, d: 1.1, t: 0.0 },
      { f: 493.88, d: 1.0, t: 1.15 },
      { f: 523.25, d: 1.5, t: 2.20 },
      { f: 440.00, d: 1.6, t: 3.80 }
    ]
  },
  kisa_uyari: {
    channelId: "ezan_kanal_kisa_v1",
    channelName: "Ezan - Kısa Uyarı",
    rawSound: "kisa_uyari",
    notes: [
      { f: 523.25, d: 0.35, t: 0.0 },
      { f: 659.25, d: 0.45, t: 0.38 },
      { f: 783.99, d: 0.85, t: 0.86 }
    ]
  },
  sessiz: {
    channelId: "ezan_kanal_sessiz_v1",
    channelName: "Ezan - Sadece Titreşim",
    rawSound: undefined,
    notes: []
  }
};

const D2R = Math.PI / 180;
const R2D = 180 / Math.PI;
const fixAngle = (a) => a - 360 * Math.floor(a / 360);
const fixHour = (h) => h - 24 * Math.floor(h / 24);

function julianDate(year, month, day) {
  if (month <= 2) {
    year -= 1;
    month += 12;
  }
  const A = Math.floor(year / 100);
  const B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + day + B - 1524.5;
}

function sunPosition(jd) {
  const D = jd - 2451545.0;
  const g = fixAngle(357.529 + 0.98560028 * D);
  const q = fixAngle(280.459 + 0.98564736 * D);
  const L = fixAngle(q + 1.915 * Math.sin(g * D2R) + 0.020 * Math.sin(2 * g * D2R));
  const e = 23.439 - 0.00000036 * D;
  const RA = fixAngle(Math.atan2(Math.cos(e * D2R) * Math.sin(L * D2R), Math.cos(L * D2R)) * R2D) / 15;
  const decl = Math.asin(Math.sin(e * D2R) * Math.sin(L * D2R)) * R2D;
  const eqT = q / 15 - fixHour(RA);
  return { decl, eqT };
}

function calculatePrayerTimes(date, lat, lng, tz) {
  const jd = julianDate(date.getFullYear(), date.getMonth() + 1, date.getDate()) - lng / (15 * 24);
  const { decl, eqT } = sunPosition(jd);
  const midDay = fixHour(12 - eqT);

  const sunAngleTime = (angle, direction) => {
    const num = -Math.sin(angle * D2R) - Math.sin(decl * D2R) * Math.sin(lat * D2R);
    const den = Math.cos(decl * D2R) * Math.cos(lat * D2R);
    const cosH = Math.min(1, Math.max(-1, num / den));
    const H = Math.acos(cosH) * R2D / 15;
    return midDay + (direction === "ccw" ? -H : H);
  };

  const asrTime = (factor) => {
    const angle = -Math.atan(1 / (factor + Math.tan(Math.abs(lat - decl) * D2R))) * R2D;
    return sunAngleTime(angle, "cw");
  };

  const times = {
    fajr: sunAngleTime(18, "ccw"),
    sunrise: sunAngleTime(0.833, "ccw") - 7 / 60,
    dhuhr: midDay + 5 / 60,
    asr: asrTime(1) + 4 / 60,
    maghrib: sunAngleTime(0.833, "cw") + 7 / 60,
    isha: sunAngleTime(17, "cw")
  };

  const offset = tz - lng / 15;
  const result = {};
  for (const key in times) {
    const totalHours = fixHour(times[key] + offset);
    const hrs = Math.floor(totalHours);
    const mins = Math.round((totalHours - hrs) * 60);
    result[key] = new Date(date.getFullYear(), date.getMonth(), date.getDate(), hrs, mins, 0);
  }
  return result;
}

function calculateQibla(lat, lng) {
  const kaabaLat = 21.422487 * D2R;
  const kaabaLng = 39.826206 * D2R;
  const phi = lat * D2R;
  const dLng = kaabaLng - lng * D2R;

  const y = Math.sin(dLng);
  const x = Math.cos(phi) * Math.tan(kaabaLat) - Math.sin(phi) * Math.cos(dLng);
  const bearing = fixAngle(Math.atan2(y, x) * R2D);

  const R = 6371;
  const dLat = kaabaLat - phi;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(phi) * Math.cos(kaabaLat) * Math.sin(dLng / 2) ** 2;
  const distance = 2 * R * Math.asin(Math.sqrt(a));

  return { bearing: Math.round(bearing * 10) / 10, distance: Math.round(distance) };
}

class SoundPreviewer {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.timer = null;
  }

  play(soundKey, onEnd) {
    if (this.isPlaying) {
      this.stop();
      if (onEnd) onEnd();
      return;
    }
    const profile = SOUND_PROFILES[soundKey];
    if (!profile || profile.notes.length === 0) {
      if (navigator.vibrate) navigator.vibrate([120, 60, 120]);
      if (onEnd) onEnd();
      return;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AudioCtx();
    this.isPlaying = true;
    const now = this.ctx.currentTime;
    let maxEnd = 0;

    profile.notes.forEach((n) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(n.f, now + n.t);
      gain.gain.setValueAtTime(0.001, now + n.t);
      gain.gain.exponentialRampToValueAtTime(0.25, now + n.t + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + n.t + n.d);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + n.t);
      osc.stop(now + n.t + n.d + 0.05);
      maxEnd = Math.max(maxEnd, n.t + n.d);
    });

    this.timer = setTimeout(() => {
      this.stop();
      if (onEnd) onEnd();
    }, (maxEnd + 0.2) * 1000);
  }

  stop() {
    if (this.timer) clearTimeout(this.timer);
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
    this.isPlaying = false;
  }
}

const defaultEnabledPrayers = {
  fajr: true,
  sunrise: false,
  dhuhr: true,
  asr: true,
  maghrib: true,
  isha: true
};

const state = {
  location: JSON.parse(localStorage.getItem("evp_location")) || CITIES[0],
  zikrCount: Number(localStorage.getItem("evp_zikr")) || 0,
  zikrTarget: Number(localStorage.getItem("evp_target")) || 33,
  notifEnabled: localStorage.getItem("evp_notif_enabled") !== "false",
  selectedSound: localStorage.getItem("evp_sound") || "ezan_saba",
  enabledPrayers: JSON.parse(localStorage.getItem("evp_enabled_prayers")) || defaultEnabledPrayers,
  customSoundData: localStorage.getItem("evp_custom_sound_data") || null,
  customSoundName: localStorage.getItem("evp_custom_sound_name") || null
};

const previewer = new SoundPreviewer();
let customAudioPlayer = null;
let lastPanelSignature = "";
let lastPanelUpdateMs = 0;

function playSelectedSound(onEnd) {
  if (state.selectedSound === "custom_file" && state.customSoundData) {
    if (customAudioPlayer) {
      customAudioPlayer.pause();
      customAudioPlayer = null;
      if (onEnd) onEnd();
      return;
    }
    customAudioPlayer = new Audio(state.customSoundData);
    customAudioPlayer.onended = () => {
      customAudioPlayer = null;
      if (onEnd) onEnd();
    };
    customAudioPlayer.play().catch(() => {
      if (onEnd) onEnd();
    });
    return;
  }
  previewer.play(state.selectedSound, onEnd);
}

function getLocalNotificationsPlugin() {
  return window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.LocalNotifications
    ? window.Capacitor.Plugins.LocalNotifications
    : null;
}

async function setupAndroidChannels(LocalNotifications) {
  for (const key of Object.keys(SOUND_PROFILES)) {
    const p = SOUND_PROFILES[key];
    await LocalNotifications.createChannel({
      id: p.channelId,
      name: p.channelName,
      description: "Namaz vakti arka plan bildirim kanalı",
      importance: 5,
      visibility: 1,
      vibration: true,
      sound: p.rawSound
    }).catch(() => {});
  }
  await LocalNotifications.createChannel({
    id: "vakit_panel_sabit_v1",
    name: "Günlük Namaz Vakitleri Paneli",
    description: "Üst panelde günlük namaz vakitlerini gösterir",
    importance: 2,
    visibility: 1,
    vibration: false,
    sound: undefined
  }).catch(() => {});
}

// Vakit girdiğinde her vakit için 1 kez bildirim kurar
async function syncBackgroundAlarms() {
  const badgeEl = document.getElementById("notifStatusBadge");
  const LocalNotifications = getLocalNotificationsPlugin();

  if (!state.notifEnabled) {
    badgeEl.textContent = "Arka Plan Bildirimi: Kapalı";
    lastPanelSignature = "";
    if (LocalNotifications) {
      const pending = await LocalNotifications.getPending().catch(() => ({ notifications: [] }));
      if (pending.notifications && pending.notifications.length > 0) {
        await LocalNotifications.cancel({ notifications: pending.notifications }).catch(() => {});
      }
    }
    return;
  }

  if (LocalNotifications) {
    try {
      let perm = await LocalNotifications.checkPermissions();
      if (perm.display !== "granted") {
        perm = await LocalNotifications.requestPermissions();
      }
      if (perm.display !== "granted") {
        badgeEl.textContent = "Bildirim İzni Verilmedi";
        return;
      }

      await setupAndroidChannels(LocalNotifications);

      const pending = await LocalNotifications.getPending();
      const prayerPending = (pending.notifications || []).filter((n) => n.id !== 7777);
      if (prayerPending.length > 0) {
        await LocalNotifications.cancel({ notifications: prayerPending });
      }

      const profile = SOUND_PROFILES[state.selectedSound] || SOUND_PROFILES.ezan_saba;
      const now = new Date();
      const notifications = [];
      let idCounter = 1001;

      for (let dayOffset = 0; dayOffset < 3; dayOffset++) {
        const targetDate = new Date(now);
        targetDate.setDate(now.getDate() + dayOffset);
        const times = calculatePrayerTimes(
          targetDate,
          state.location.lat,
          state.location.lng,
          state.location.tz
        );

        for (const meta of PRAYER_META) {
          if (!state.enabledPrayers[meta.key]) continue;
          const fireAt = times[meta.key];
          if (fireAt > now) {
            const timeStr = fireAt.toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
            notifications.push({
              id: idCounter++,
              title: `${meta.label} Vakti (${timeStr})`,
              body: `${state.location.name} için ${meta.label.toLowerCase()} vakti girdi.`,
              channelId: profile.channelId,
              schedule: {
                at: fireAt,
                allowWhileIdle: true
              }
            });
          }
        }
      }

      if (notifications.length > 0) {
        await LocalNotifications.schedule({ notifications });
      }
      badgeEl.textContent = `Aktif • ${notifications.length} Tek Seferlik Vakit Bildirimi Kurulu`;
      lastPanelSignature = "";
      tick();
    } catch (err) {
      badgeEl.textContent = "Android Alarm Hatası";
      console.error(err);
    }
  } else {
    if ("Notification" in window && Notification.permission === "default") {
      await Notification.requestPermission().catch(() => {});
    }
    badgeEl.textContent = "Web Modu (Arka plan için APK kurun)";
  }
}

// Üst panelde kaydırınca tüm vakitleri gösterir; dakikada en fazla 1 kez ve yalnızca metin değişince günceller
async function updateTopPanelPrayerTimes(locName, nextLabel, nextTimeStr, todayTimes) {
  if (!state.notifEnabled) return;
  const LocalNotifications = getLocalNotificationsPlugin();
  if (!LocalNotifications) return;

  const summaryLine = PRAYER_META
    .map((p) => `${p.label}: ${formatTime(todayTimes[p.key])}`)
    .join("  •  ");

  const title = `${locName} • Sıradaki: ${nextLabel} (${nextTimeStr})`;
  const body = summaryLine;
  const signature = `${title}|${body}`;
  const nowMs = Date.now();

  if (signature === lastPanelSignature && nowMs - lastPanelUpdateMs < 60000) {
    return;
  }

  lastPanelSignature = signature;
  lastPanelUpdateMs = nowMs;

  try {
    await LocalNotifications.schedule({
      notifications: [
        {
          id: 7777,
          title,
          body,
          channelId: "vakit_panel_sabit_v1",
          ongoing: true,
          autoCancel: false,
          silent: true
        }
      ]
    });
  } catch (_) {}
}

async function triggerTestNotification() {
  playSelectedSound();
  const LocalNotifications = getLocalNotificationsPlugin();
  const profile = SOUND_PROFILES[state.selectedSound] || SOUND_PROFILES.ezan_saba;

  if (LocalNotifications) {
    let perm = await LocalNotifications.checkPermissions();
    if (perm.display !== "granted") {
      perm = await LocalNotifications.requestPermissions();
    }
    await setupAndroidChannels(LocalNotifications);
    await LocalNotifications.schedule({
      notifications: [
        {
          id: 9999,
          title: "Ezan Vakti Pro - Tek Seferlik Test",
          body: `${state.location.name} için bildirim testi gönderildi.`,
          channelId: profile.channelId,
          schedule: { at: new Date(Date.now() + 1500), allowWhileIdle: true }
        }
      ]
    });
  } else if ("Notification" in window && Notification.permission === "granted") {
    new Notification("Ezan Vakti Pro - Tek Seferlik Test", {
      body: `${state.location.name} için bildirim testi gönderildi.`
    });
  }
}

const citySelect = document.getElementById("citySelect");
const soundSelect = document.getElementById("soundSelect");
const masterNotifToggle = document.getElementById("masterNotifToggle");
const prayerTogglesEl = document.getElementById("prayerToggles");
const prayersGrid = document.getElementById("prayersGrid");

function applyLocation(newLoc) {
  state.location = newLoc;
  localStorage.setItem("evp_location", JSON.stringify(state.location));
  lastPanelSignature = "";
  initCities();
  updateQiblaUI();
  tick();
  syncBackgroundAlarms();
}

function initCities() {
  citySelect.innerHTML = "";
  const list = [...CITIES];
  if (!list.some((c) => c.name === state.location.name)) {
    list.unshift(state.location);
  }
  list.forEach((city, idx) => {
    const opt = document.createElement("option");
    opt.value = idx;
    opt.textContent = city.name;
    if (city.name === state.location.name) opt.selected = true;
    citySelect.appendChild(opt);
  });

  citySelect.onchange = () => {
    const chosen = list[Number(citySelect.value)];
    if (!chosen || chosen.name === state.location.name) return;
    const confirmed = confirm(`Konumunuz değişti (${chosen.name}). Vakitler güncellensin mi?`);
    if (confirmed) {
      applyLocation(chosen);
    } else {
      initCities();
    }
  };
}

function initCustomSoundPicker() {
  const fileInput = document.getElementById("customSoundFile");
  const nameLabel = document.getElementById("customSoundName");
  if (!fileInput || !nameLabel) return;

  if (state.customSoundData && !Array.from(soundSelect.options).some((o) => o.value === "custom_file")) {
    const opt = document.createElement("option");
    opt.value = "custom_file";
    opt.textContent = `6. Özel Dosya: ${state.customSoundName || "Seçilen Ses"}`;
    soundSelect.appendChild(opt);
  }

  soundSelect.value = state.selectedSound;
  if (state.customSoundName) {
    nameLabel.textContent = `Seçili dosya: ${state.customSoundName}`;
  }

  fileInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      alert("Lütfen 4 MB'tan küçük bir ses dosyası seçin.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      state.customSoundData = reader.result;
      state.customSoundName = file.name;
      state.selectedSound = "custom_file";
      localStorage.setItem("evp_custom_sound_data", state.customSoundData);
      localStorage.setItem("evp_custom_sound_name", state.customSoundName);
      localStorage.setItem("evp_sound", "custom_file");

      let opt = Array.from(soundSelect.options).find((o) => o.value === "custom_file");
      if (!opt) {
        opt = document.createElement("option");
        opt.value = "custom_file";
        soundSelect.appendChild(opt);
      }
      opt.textContent = `6. Özel Dosya: ${file.name}`;
      soundSelect.value = "custom_file";
      nameLabel.textContent = `Seçili dosya: ${file.name}`;
      syncBackgroundAlarms();
    };
    reader.readAsDataURL(file);
  });
}

function initNotificationControls() {
  masterNotifToggle.checked = state.notifEnabled;
  masterNotifToggle.addEventListener("change", () => {
    state.notifEnabled = masterNotifToggle.checked;
    localStorage.setItem("evp_notif_enabled", state.notifEnabled);
    syncBackgroundAlarms();
  });

  initCustomSoundPicker();

  soundSelect.addEventListener("change", () => {
    state.selectedSound = soundSelect.value;
    localStorage.setItem("evp_sound", state.selectedSound);
    syncBackgroundAlarms();
  });

  const previewBtnText = document.getElementById("previewBtnText");
  document.getElementById("previewSoundBtn").addEventListener("click", () => {
    previewBtnText.textContent = (previewer.isPlaying || customAudioPlayer) ? "Sesi Dinle" : "Durdur";
    playSelectedSound(() => {
      previewBtnText.textContent = "Sesi Dinle";
    });
  });

  document.getElementById("testNotifBtn").addEventListener("click", triggerTestNotification);

  prayerTogglesEl.innerHTML = PRAYER_META.map((p) => {
    const checked = state.enabledPrayers[p.key] ? "checked" : "";
    return `
      <label class="mini-toggle">
        <span>${p.label}</span>
        <input type="checkbox" data-prayer="${p.key}" ${checked} />
      </label>
    `;
  }).join("");

  prayerTogglesEl.querySelectorAll("input").forEach((inp) => {
    inp.addEventListener("change", () => {
      state.enabledPrayers[inp.dataset.prayer] = inp.checked;
      localStorage.setItem("evp_enabled_prayers", JSON.stringify(state.enabledPrayers));
      syncBackgroundAlarms();
    });
  });
}

function formatTime(date) {
  return date.toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
}

function formatDuration(ms) {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const h = String(Math.floor(totalSec / 3600)).padStart(2, "0");
  const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
  const s = String(totalSec % 60).padStart(2, "0");
  return `${h}:${m}:${s}`;
}

function updateDates(now) {
  document.getElementById("gregorianDate").textContent = now.toLocaleDateString("tr-TR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
  try {
    document.getElementById("hijriDate").textContent = new Intl.DateTimeFormat("tr-TR-u-ca-islamic", {
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(now);
  } catch {
    document.getElementById("hijriDate").textContent = "";
  }
}

function updateQiblaUI() {
  const { lat, lng } = state.location;
  const { bearing, distance } = calculateQibla(lat, lng);
  document.getElementById("qiblaAngleBadge").textContent = `${bearing}°`;
  document.getElementById("kaabaDistance").textContent = `Kabe Mesafesi: ${distance.toLocaleString("tr-TR")} km`;
  document.getElementById("qiblaNeedle").style.transform = `rotate(${bearing}deg)`;
  document.getElementById("coordsText").textContent = `${lat.toFixed(4)}°K, ${lng.toFixed(4)}°D`;
}

function tick() {
  const now = new Date();
  document.getElementById("liveClock").textContent = now.toLocaleTimeString("tr-TR");
  updateDates(now);

  const { lat, lng, tz } = state.location;
  const todayTimes = calculatePrayerTimes(now, lat, lng, tz);

  let nextKey = null;
  let nextTime = null;
  let prevTime = null;

  for (let i = 0; i < PRAYER_META.length; i++) {
    const key = PRAYER_META[i].key;
    if (todayTimes[key] > now) {
      nextKey = key;
      nextTime = todayTimes[key];
      if (i > 0) {
        prevTime = todayTimes[PRAYER_META[i - 1].key];
      } else {
        const yesterday = new Date(now);
        yesterday.setDate(now.getDate() - 1);
        prevTime = calculatePrayerTimes(yesterday, lat, lng, tz).isha;
      }
      break;
    }
  }

  if (!nextKey) {
    const tomorrow = new Date(now);
    tomorrow.setDate(now.getDate() + 1);
    const tomorrowTimes = calculatePrayerTimes(tomorrow, lat, lng, tz);
    nextKey = "fajr";
    nextTime = tomorrowTimes.fajr;
    prevTime = todayTimes.isha;
  }

  const nextMeta = PRAYER_META.find((p) => p.key === nextKey);
  document.getElementById("nextPrayerName").textContent = nextMeta.label;
  document.getElementById("countdownTimer").textContent = formatDuration(nextTime - now);

  const totalSpan = Math.max(1, nextTime - prevTime);
  const elapsed = Math.max(0, now - prevTime);
  const pct = Math.min(100, Math.max(0, (elapsed / totalSpan) * 100));
  document.getElementById("prayerProgress").style.width = `${pct.toFixed(1)}%`;

  prayersGrid.innerHTML = PRAYER_META.map((p) => {
    const isActive = p.key === nextKey;
    return `
      <div class="prayer-card ${isActive ? "active" : ""}">
        <div class="prayer-name">${p.label}</div>
        <div class="prayer-time">${formatTime(todayTimes[p.key])}</div>
      </div>
    `;
  }).join("");

  updateTopPanelPrayerTimes(
    state.location.name,
    nextMeta.label,
    formatTime(nextTime),
    todayTimes
  );
}

document.getElementById("gpsBtn").addEventListener("click", () => {
  if (!navigator.geolocation) return alert("Konum servisi desteklenmiyor.");
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const tz = -new Date().getTimezoneOffset() / 60;
      const detected = {
        name: `GPS (${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)})`,
        lat: pos.coords.latitude,
        lng: pos.coords.longitude,
        tz
      };
      const confirmed = confirm(`Konumunuz değişti (${detected.name}). Vakitler güncellensin mi?`);
      if (confirmed) {
        applyLocation(detected);
      }
    },
    () => alert("Konum alınamadı, lütfen listeden şehir seçin.")
  );
});

const themeToggle = document.getElementById("themeToggle");
if (localStorage.getItem("evp_theme") === "light") document.body.classList.add("light");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  localStorage.setItem("evp_theme", document.body.classList.contains("light") ? "light" : "dark");
});

document.getElementById("compassPermBtn").addEventListener("click", async () => {
  if (typeof DeviceOrientationEvent !== "undefined" && typeof DeviceOrientationEvent.requestPermission === "function") {
    try {
      const res = await DeviceOrientationEvent.requestPermission();
      if (res !== "granted") return;
    } catch { return; }
  }
  window.addEventListener("deviceorientation", (e) => {
    const heading = e.webkitCompassHeading || (e.alpha ? 360 - e.alpha : 0);
    document.getElementById("compassDial").style.transform = `rotate(${-heading}deg)`;
  });
  alert("Pusula sensörü etkinleştirildi.");
});

function renderZikr() {
  document.getElementById("zikrCount").textContent = state.zikrCount;
  document.getElementById("zikrTargetText").textContent = state.zikrTarget === 0 ? "∞" : state.zikrTarget;
  document.getElementById("zikrLap").textContent = state.zikrTarget > 0 ? Math.floor(state.zikrCount / state.zikrTarget) : 0;
}

document.getElementById("zikrTapBtn").addEventListener("click", () => {
  state.zikrCount += 1;
  localStorage.setItem("evp_zikr", state.zikrCount);
  if (navigator.vibrate) {
    const hit = state.zikrTarget > 0 && state.zikrCount % state.zikrTarget === 0;
    navigator.vibrate(hit ? [60, 40, 60] : 20);
  }
  renderZikr();
});

document.getElementById("zikrResetBtn").addEventListener("click", () => {
  state.zikrCount = 0;
  localStorage.setItem("evp_zikr", 0);
  renderZikr();
});

document.querySelectorAll(".target-btn").forEach((btn) => {
  btn.classList.toggle("active", Number(btn.dataset.target) === state.zikrTarget);
  btn.addEventListener("click", () => {
    document.querySelectorAll(".target-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.zikrTarget = Number(btn.dataset.target);
    localStorage.setItem("evp_target", state.zikrTarget);
    renderZikr();
  });
});

initCities();
initNotificationControls();
updateQiblaUI();
renderZikr();
tick();
setInterval(tick, 1000);
syncBackgroundAlarms();
