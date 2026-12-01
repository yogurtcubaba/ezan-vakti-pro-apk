// ==========================================================
// Ezan Vakti Pro v2 - Canlı Bildirim Çubuğu, Özel Sesler & Kitaplık
// ==========================================================

const CITIES = [
  { name: "Silifke, Mersin", lat: 36.3778, lng: 33.9344, tz: 3 },
  { name: "Mersin (Merkez)", lat: 36.8121, lng: 34.6415, tz: 3 },
  { name: "İstanbul", lat: 41.0082, lng: 28.9784, tz: 3 },
  { name: "Ankara", lat: 39.9334, lng: 32.8597, tz: 3 },
  { name: "İzmir", lat: 38.4237, lng: 27.1428, tz: 3 },
  { name: "Bursa", lat: 40.1885, lng: 29.0610, tz: 3 },
  { name: "Antalya", lat: 36.8969, lng: 30.7133, tz: 3 },
  { name: "Adana", lat: 37.0000, lng: 35.3213, tz: 3 },
  { name: "Konya", lat: 37.8746, lng: 32.4932, tz: 3 },
  { name: "Gaziantep", lat: 37.0662, lng: 37.3833, tz: 3 },
  { name: "Şanlıurfa", lat: 37.1591, lng: 38.7969, tz: 3 },
  { name: "Kayseri", lat: 38.7205, lng: 35.4826, tz: 3 },
  { name: "Trabzon", lat: 41.0027, lng: 39.7168, tz: 3 },
  { name: "Samsun", lat: 41.2867, lng: 36.3300, tz: 3 },
  { name: "Diyarbakır", lat: 37.9144, lng: 40.2306, tz: 3 },
  { name: "Erzurum", lat: 39.9055, lng: 41.2658, tz: 3 },
  { name: "Eskişehir", lat: 39.7767, lng: 30.5206, tz: 3 },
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

const BUILTIN_SOUNDS = {
  ezan_saba: {
    id: "ezan_saba",
    label: "1. Saba Makamı Ezan Çağrısı (Klasik)",
    channelId: "ezan_kanal_saba_v2",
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
    id: "ezan_hicaz",
    label: "2. Hicaz Makamı Ezan Çağrısı",
    channelId: "ezan_kanal_hicaz_v2",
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
    id: "huzur_ney",
    label: "3. Yumuşak Ney / Huzur Melodisi",
    channelId: "ezan_kanal_ney_v2",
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
    id: "kisa_uyari",
    label: "4. Kısa Akustik Bildirim Sesi",
    channelId: "ezan_kanal_kisa_v2",
    channelName: "Ezan - Kısa Uyarı",
    rawSound: "kisa_uyari",
    notes: [
      { f: 523.25, d: 0.35, t: 0.0 },
      { f: 659.25, d: 0.45, t: 0.38 },
      { f: 783.99, d: 0.85, t: 0.86 }
    ]
  },
  sessiz: {
    id: "sessiz",
    label: "5. Sadece Titreşim / Sessiz Bildirim",
    channelId: "ezan_kanal_sessiz_v2",
    channelName: "Ezan - Sadece Titreşim",
    rawSound: undefined,
    notes: []
  }
};

// ==========================================================
// IndexedDB Özel Ses Dosyası Deposu
// ==========================================================
const SoundDB = {
  dbName: "EzanVaktiSoundsDB",
  storeName: "customSounds",
  open() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(this.dbName, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(this.storeName)) {
          req.result.createObjectStore(this.storeName, { keyPath: "id" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  },
  async getAll() {
    const db = await this.open();
    return new Promise((resolve) => {
      const tx = db.transaction(this.storeName, "readonly");
      const req = tx.objectStore(this.storeName).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => resolve([]);
    });
  },
  async put(item) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(this.storeName, "readwrite");
      tx.objectStore(this.storeName).put(item);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  },
  async delete(id) {
    const db = await this.open();
    return new Promise((resolve) => {
      const tx = db.transaction(this.storeName, "readwrite");
      tx.objectStore(this.storeName).delete(id);
      tx.oncomplete = () => resolve();
    });
  }
};

// ==========================================================
// Astronomik Hesaplama
// ==========================================================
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

// ==========================================================
// Ses Çalar (Yerleşik Sentez + Yüklenen Özel Sesler)
// ==========================================================
class AudioPlayerManager {
  constructor() {
    this.ctx = null;
    this.audioEl = null;
    this.isPlaying = false;
    this.timer = null;
  }

  async play(soundId, customSounds, onEnd) {
    if (this.isPlaying) {
      this.stop();
      if (onEnd) onEnd();
      return;
    }

    // Özel yüklenmiş ses dosyası mı?
    if (soundId.startsWith("custom_")) {
      const found = customSounds.find((s) => s.id === soundId);
      if (!found) return;
      this.isPlaying = true;
      this.audioEl = new Audio(found.dataUrl);
      this.audioEl.onended = () => {
        this.stop();
        if (onEnd) onEnd();
      };
      this.audioEl.play().catch(() => {
        this.stop();
        if (onEnd) onEnd();
      });
      return;
    }

    const profile = BUILTIN_SOUNDS[soundId];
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
    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl = null;
    }
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
    this.isPlaying = false;
  }
}

// Durum Yönetimi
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
  ongoingBar: localStorage.getItem("evp_ongoing_bar") !== "false",
  selectedSound: localStorage.getItem("evp_sound") || "ezan_saba",
  enabledPrayers: JSON.parse(localStorage.getItem("evp_enabled_prayers")) || defaultEnabledPrayers,
  customSounds: [],
  activeSurahId: "yasin",
  arabicFontSize: Number(localStorage.getItem("evp_arabic_size")) || 1.65,
  lastOngoingMinute: -1
};

const player = new AudioPlayerManager();

// ==========================================================
// Android Sürekli Bildirim Paneli & Arka Plan Alarmları
// ==========================================================
function getLocalNotificationsPlugin() {
  return window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.LocalNotifications
    ? window.Capacitor.Plugins.LocalNotifications
    : null;
}

function getFilesystemPlugin() {
  return window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Filesystem
    ? window.Capacitor.Plugins.Filesystem
    : null;
}

async function resolveActiveChannel(LocalNotifications) {
  // 1. Yerleşik ses profili ise
  if (BUILTIN_SOUNDS[state.selectedSound]) {
    const p = BUILTIN_SOUNDS[state.selectedSound];
    await LocalNotifications.createChannel({
      id: p.channelId,
      name: p.channelName,
      description: "Namaz vakti arka plan alarm kanalı",
      importance: 5,
      visibility: 1,
      vibration: true,
      sound: p.rawSound
    }).catch(() => {});
    return p.channelId;
  }

  // 2. Özel yüklenen ses dosyası ise: Dosyayı Android Filesystem'a yaz ve kanala bağla
  const custom = state.customSounds.find((s) => s.id === state.selectedSound);
  const Filesystem = getFilesystemPlugin();
  if (custom && Filesystem) {
    try {
      const base64Data = custom.dataUrl.split(",")[1];
      const ext = (custom.name.split(".").pop() || "mp3").toLowerCase();
      const fileName = `${custom.id}.${ext}`;
      const saved = await Filesystem.writeFile({
        path: fileName,
        data: base64Data,
        directory: "DATA"
      });
      const channelId = `custom_channel_${custom.id}`;
      await LocalNotifications.createChannel({
        id: channelId,
        name: `Özel Ezan: ${custom.name}`,
        description: "Kullanıcı tarafından yüklenen özel ezan sesi",
        importance: 5,
        visibility: 1,
        vibration: true,
        sound: saved.uri
      });
      return channelId;
    } catch (e) {
      console.error("Özel ses kanalı oluşturulamadı:", e);
    }
  }

  // Yedek kanal
  const fallback = BUILTIN_SOUNDS.ezan_saba;
  await LocalNotifications.createChannel({
    id: fallback.channelId,
    name: fallback.channelName,
    importance: 5,
    visibility: 1,
    vibration: true,
    sound: fallback.rawSound
  }).catch(() => {});
  return fallback.channelId;
}

// Sürekli Bildirim Çubuğunu (Ongoing Notification ID: 500) Güncelle
async function updateOngoingNotificationBar(todayTimes, nextLabel, minsLeft, allTimesSummary) {
  const LocalNotifications = getLocalNotificationsPlugin();
  if (!LocalNotifications) return;

  if (!state.ongoingBar) {
    await LocalNotifications.cancel({ notifications: [{ id: 500 }] }).catch(() => {});
    return;
  }

  try {
    await LocalNotifications.createChannel({
      id: "ezan_sabit_cubuk_v2",
      name: "Sürekli Vakit Bilgi Çubuğu",
      description: "Bildirim panelinde sürekli vakitleri ve kalan dakikayı gösterir",
      importance: 2, // LOW: Sessiz ve titreşimsiz sabit bilgi bildirimi
      visibility: 1,
      vibration: false
    }).catch(() => {});

    await LocalNotifications.schedule({
      notifications: [
        {
          id: 500,
          title: `${nextLabel} vaktine ${minsLeft} dk kaldı • ${state.location.name}`,
          body: allTimesSummary,
          channelId: "ezan_sabit_cubuk_v2",
          ongoing: true,    // Bildirim panelinde kaydırılarak kapanmaz, sabit kalır
          autoCancel: false
        }
      ]
    });
  } catch (e) {
    console.error("Sabit bildirim güncellenemedi:", e);
  }
}

async function syncBackgroundAlarms() {
  const badgeEl = document.getElementById("notifStatusBadge");
  const LocalNotifications = getLocalNotificationsPlugin();

  if (!state.notifEnabled) {
    badgeEl.textContent = "Vakit Alarmları: Kapalı";
    if (LocalNotifications) {
      const pending = await LocalNotifications.getPending().catch(() => ({ notifications: [] }));
      const alarmNotifs = (pending.notifications || []).filter((n) => n.id !== 500);
      if (alarmNotifs.length > 0) {
        await LocalNotifications.cancel({ notifications: alarmNotifs }).catch(() => {});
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

      const activeChannelId = await resolveActiveChannel(LocalNotifications);

      const pending = await LocalNotifications.getPending();
      const oldAlarms = (pending.notifications || []).filter((n) => n.id !== 500);
      if (oldAlarms.length > 0) {
        await LocalNotifications.cancel({ notifications: oldAlarms });
      }

      const now = new Date();
      const notifications = [];
      let idCounter = 1001;

      for (let dayOffset = 0; dayOffset < 7; dayOffset++) {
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
              title: `${meta.label} Vakti Girdi (${timeStr})`,
              body: `${state.location.name} için ${meta.label.toLowerCase()} namazı vakti.`,
              channelId: activeChannelId,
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
      badgeEl.textContent = `Aktif • ${notifications.length} Vakit Alarmı Kurulu`;
    } catch (err) {
      badgeEl.textContent = "Android Alarm Hatası";
      console.error(err);
    }
  } else {
    badgeEl.textContent = "Web Önizleme (Tam özellik için APK kurun)";
  }
}

async function triggerTestNotification() {
  const LocalNotifications = getLocalNotificationsPlugin();
  if (LocalNotifications) {
    let perm = await LocalNotifications.checkPermissions();
    if (perm.display !== "granted") {
      perm = await LocalNotifications.requestPermissions();
    }
    const activeChannelId = await resolveActiveChannel(LocalNotifications);
    const fireDate = new Date(Date.now() + 5000);
    await LocalNotifications.schedule({
      notifications: [
        {
          id: 9999,
          title: "Ezan Vakti Pro - Test Bildirimi",
          body: "Seçili sesinizle ekran kapalıyken bile bildirim alacaksınız.",
          channelId: activeChannelId,
          schedule: { at: fireDate, allowWhileIdle: true }
        }
      ]
    });
    alert("5 saniye içinde bildirim gelecek. Ekranı kilitleyip sesi test edebilirsiniz!");
  } else {
    player.play(state.selectedSound, state.customSounds);
    alert("Seçili ses önizlemesi çalındı. Ekran kapalıyken bildirim için APK dosyasını kurun.");
  }
}

// ==========================================================
// Özel Ses Dosyası Yükleme & Listeleme Arayüzü
// ==========================================================
function refreshSoundDropdown() {
  const soundSelect = document.getElementById("soundSelect");
  soundSelect.innerHTML = "";

  const builtinGroup = document.createElement("optgroup");
  builtinGroup.label = "Hazır Ezan & Uyarı Sesleri";
  Object.values(BUILTIN_SOUNDS).forEach((s) => {
    const opt = document.createElement("option");
    opt.value = s.id;
    opt.textContent = s.label;
    if (state.selectedSound === s.id) opt.selected = true;
    builtinGroup.appendChild(opt);
  });
  soundSelect.appendChild(builtinGroup);

  if (state.customSounds.length > 0) {
    const customGroup = document.createElement("optgroup");
    customGroup.label = "Yüklediğim Özel Sesler";
    state.customSounds.forEach((cs) => {
      const opt = document.createElement("option");
      opt.value = cs.id;
      opt.textContent = `🎵 ${cs.name}`;
      if (state.selectedSound === cs.id) opt.selected = true;
      customGroup.appendChild(opt);
    });
    soundSelect.appendChild(customGroup);
  }
}

function renderCustomSoundsList() {
  const listEl = document.getElementById("customSoundsList");
  if (state.customSounds.length === 0) {
    listEl.innerHTML = `<p class="panel-desc">Henüz özel ses dosyası yüklemediniz. Yukarıdaki alandan telefonunuzdaki bir ses dosyasını seçebilirsiniz.</p>`;
    return;
  }

  listEl.innerHTML = state.customSounds
    .map((cs) => {
      const isSelected = state.selectedSound === cs.id;
      const sizeKb = Math.round(cs.size / 1024);
      return `
        <div class="custom-sound-item ${isSelected ? "selected" : ""}">
          <div class="sound-item-info">
            <span class="sound-item-name">🎵 ${cs.name}</span>
            <span class="sound-item-meta">${sizeKb} KB • ${isSelected ? "Aktif Bildirim Sesi" : "Kullanıma Hazır"}</span>
          </div>
          <div class="sound-item-actions">
            <button class="small-btn" data-action="play" data-id="${cs.id}">Dinle</button>
            <button class="small-btn" data-action="select" data-id="${cs.id}">${isSelected ? "Seçili ✓" : "Bildirim Yap"}</button>
            <button class="danger-btn" data-action="delete" data-id="${cs.id}">Sil</button>
          </div>
        </div>
      `;
    })
    .join("");

  listEl.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.id;
      const action = btn.dataset.action;
      if (action === "play") {
        player.play(id, state.customSounds);
      } else if (action === "select") {
        state.selectedSound = id;
        localStorage.setItem("evp_sound", id);
        refreshSoundDropdown();
        renderCustomSoundsList();
        await syncBackgroundAlarms();
      } else if (action === "delete") {
        player.stop();
        await SoundDB.delete(id);
        state.customSounds = state.customSounds.filter((s) => s.id !== id);
        if (state.selectedSound === id) {
          state.selectedSound = "ezan_saba";
          localStorage.setItem("evp_sound", "ezan_saba");
        }
        refreshSoundDropdown();
        renderCustomSoundsList();
        await syncBackgroundAlarms();
      }
    });
  });
}

function initAudioUploader() {
  const input = document.getElementById("customAudioInput");
  input.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    if (file.size > 15 * 1024 * 1024) {
      alert("Lütfen 15 MB boyutundan küçük bir ses dosyası seçin.");
      return;
    }

    const reader = new FileReader();
    reader.onload = async () => {
      const newItem = {
        id: `custom_${Date.now()}`,
        name: file.name,
        size: file.size,
        dataUrl: reader.result
      };
      await SoundDB.put(newItem);
      state.customSounds.push(newItem);
      state.selectedSound = newItem.id;
      localStorage.setItem("evp_sound", newItem.id);
      refreshSoundDropdown();
      renderCustomSoundsList();
      await syncBackgroundAlarms();
      alert(`"${file.name}" yüklendi ve aktif bildirim sesi olarak ayarlandı!`);
    };
    reader.readAsDataURL(file);
    input.value = "";
  });
}

// ==========================================================
// Sure Kitaplığı Yönetimi
// ==========================================================
function renderSurahPills() {
  const pillsEl = document.getElementById("surahPills");
  pillsEl.innerHTML = SURAHS.map(
    (s) => `
      <button class="surah-pill ${s.id === state.activeSurahId ? "active" : ""}" data-surah="${s.id}">
        ${s.title}
      </button>
    `
  ).join("");

  pillsEl.querySelectorAll(".surah-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeSurahId = btn.dataset.surah;
      renderSurahPills();
      renderSurahReader();
    });
  });
}

function renderSurahReader() {
  const readerEl = document.getElementById("surahReader");
  const surah = SURAHS.find((s) => s.id === state.activeSurahId) || SURAHS[0];
  const showAr = document.getElementById("showArabicCheck").checked;
  const showTr = document.getElementById("showTranslitCheck").checked;
  const showMeal = document.getElementById("showMealCheck").checked;

  document.documentElement.style.setProperty("--arabic-size", `${state.arabicFontSize}rem`);

  const basmalaHtml =
    surah.basmala && showAr
      ? `<div class="basmala">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّح۪يمِ</div>`
      : "";

  const ayahsHtml = surah.ayahs
    .map(
      (a) => `
      <article class="ayah-block">
        <span class="ayah-num">${a.n}. Ayet</span>
        ${showAr ? `<div class="ayah-arabic">${a.ar}</div>` : ""}
        ${showTr ? `<div class="ayah-translit">${a.tr}</div>` : ""}
        ${showMeal ? `<div class="ayah-meal">${a.meal}</div>` : ""}
      </article>
    `
    )
    .join("");

  readerEl.innerHTML = `
    <div class="surah-banner">
      <h2>${surah.title}</h2>
      <p>${surah.info}</p>
    </div>
    ${basmalaHtml}
    ${ayahsHtml}
  `;
}

function initLibrary() {
  renderSurahPills();
  renderSurahReader();

  ["showArabicCheck", "showTranslitCheck", "showMealCheck"].forEach((id) => {
    document.getElementById(id).addEventListener("change", renderSurahReader);
  });

  document.getElementById("fontUpBtn").addEventListener("click", () => {
    state.arabicFontSize = Math.min(2.6, Math.round((state.arabicFontSize + 0.15) * 100) / 100);
    localStorage.setItem("evp_arabic_size", state.arabicFontSize);
    renderSurahReader();
  });

  document.getElementById("fontDownBtn").addEventListener("click", () => {
    state.arabicFontSize = Math.max(1.15, Math.round((state.arabicFontSize - 0.15) * 100) / 100);
    localStorage.setItem("evp_arabic_size", state.arabicFontSize);
    renderSurahReader();
  });
}

// ==========================================================
// Ana Zamanlayıcı ve Arayüz Güncelleme
// ==========================================================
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
  const diffMs = Math.max(0, nextTime - now);
  const minsLeft = Math.ceil(diffMs / 60000);

  document.getElementById("nextPrayerName").textContent = nextMeta.label;
  document.getElementById("countdownTimer").textContent = formatDuration(diffMs);

  const totalSpan = Math.max(1, nextTime - prevTime);
  const elapsed = Math.max(0, now - prevTime);
  const pct = Math.min(100, Math.max(0, (elapsed / totalSpan) * 100));
  document.getElementById("prayerProgress").style.width = `${pct.toFixed(1)}%`;

  document.getElementById("prayersGrid").innerHTML = PRAYER_META.map((p) => {
    const isActive = p.key === nextKey;
    return `
      <div class="prayer-card ${isActive ? "active" : ""}">
        <div class="prayer-name">${p.label}</div>
        <div class="prayer-time">${formatTime(todayTimes[p.key])}</div>
      </div>
    `;
  }).join("");

  // Sabit Bildirim Çubuğu Özetini Güncelle
  const summaryLine = PRAYER_META.map((p) => `${p.label} ${formatTime(todayTimes[p.key])}`).join(" • ");
  document.getElementById("mockupNextTag").textContent = `Sıradaki: ${nextMeta.label}`;
  document.getElementById("mockupTitle").textContent = `${nextMeta.label} vaktine ${minsLeft} dk kaldı`;
  document.getElementById("mockupBody").textContent = summaryLine;

  // Her dakika değişiminde Android sabit bildirimini tazele
  const currentMinute = now.getMinutes();
  if (state.lastOngoingMinute !== currentMinute) {
    state.lastOngoingMinute = currentMinute;
    updateOngoingNotificationBar(todayTimes, nextMeta.label, minsLeft, summaryLine);
  }
}

function initTabs() {
  const tabBtns = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".tab-panel");
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      panels.forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      document.getElementById(btn.dataset.tab).classList.add("active");
    });
  });
}

function initCities() {
  const citySelect = document.getElementById("citySelect");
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
    state.location = list[Number(citySelect.value)];
    localStorage.setItem("evp_location", JSON.stringify(state.location));
    state.lastOngoingMinute = -1;
    updateQiblaUI();
    tick();
    syncBackgroundAlarms();
  };
}

function initControls() {
  const masterNotifToggle = document.getElementById("masterNotifToggle");
  masterNotifToggle.checked = state.notifEnabled;
  masterNotifToggle.addEventListener("change", () => {
    state.notifEnabled = masterNotifToggle.checked;
    localStorage.setItem("evp_notif_enabled", state.notifEnabled);
    syncBackgroundAlarms();
  });

  const ongoingBarToggle = document.getElementById("ongoingBarToggle");
  ongoingBarToggle.checked = state.ongoingBar;
  ongoingBarToggle.addEventListener("change", () => {
    state.ongoingBar = ongoingBarToggle.checked;
    localStorage.setItem("evp_ongoing_bar", state.ongoingBar);
    state.lastOngoingMinute = -1;
    tick();
  });

  const soundSelect = document.getElementById("soundSelect");
  soundSelect.addEventListener("change", () => {
    state.selectedSound = soundSelect.value;
    localStorage.setItem("evp_sound", state.selectedSound);
    renderCustomSoundsList();
    syncBackgroundAlarms();
  });

  const previewBtnText = document.getElementById("previewBtnText");
  document.getElementById("previewSoundBtn").addEventListener("click", () => {
    previewBtnText.textContent = player.isPlaying ? "Sesi Dinle" : "Durdur";
    player.play(state.selectedSound, state.customSounds, () => {
      previewBtnText.textContent = "Sesi Dinle";
    });
  });

  document.getElementById("testNotifBtn").addEventListener("click", triggerTestNotification);

  const prayerTogglesEl = document.getElementById("prayerToggles");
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

  document.getElementById("gpsBtn").addEventListener("click", () => {
    if (!navigator.geolocation) return alert("Konum servisi desteklenmiyor.");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const tz = -new Date().getTimezoneOffset() / 60;
        state.location = {
          name: `GPS (${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)})`,
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          tz
        };
        localStorage.setItem("evp_location", JSON.stringify(state.location));
        state.lastOngoingMinute = -1;
        initCities();
        updateQiblaUI();
        tick();
        syncBackgroundAlarms();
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

  // Zikirmatik
  const renderZikr = () => {
    document.getElementById("zikrCount").textContent = state.zikrCount;
    document.getElementById("zikrTargetText").textContent = state.zikrTarget === 0 ? "∞" : state.zikrTarget;
    document.getElementById("zikrLap").textContent = state.zikrTarget > 0 ? Math.floor(state.zikrCount / state.zikrTarget) : 0;
  };
  renderZikr();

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
}

// Başlat
(async function bootstrap() {
  state.customSounds = await SoundDB.getAll();
  initTabs();
  initCities();
  refreshSoundDropdown();
  renderCustomSoundsList();
  initAudioUploader();
  initControls();
  initLibrary();
  updateQiblaUI();
  tick();
  setInterval(tick, 1000);
  await syncBackgroundAlarms();
})();
