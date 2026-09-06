(() => {
"use strict";

const config = window.INVITATION_CONFIG;

const $  = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => [...p.querySelectorAll(s)];

let selectedType  = config.invitationType || "home";
let currentConfig = config[selectedType];

/* ============================================================
   HTML ESCAPE
============================================================ */

function escapeHTML(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

/* ============================================================
   LOAD INVITATION
============================================================ */

function loadInvitation(type) {
  selectedType  = type;
  currentConfig = config[type];
  if (!currentConfig) return;

  const set = (id, value) => {
    const node = $(`#${id}`);
    if (node) node.href = value;
  };

  $$("[data-field]").forEach(node => {
    const field = node.dataset.field;
    if (Object.prototype.hasOwnProperty.call(currentConfig, field)) {
      node.textContent = currentConfig[field] || "";
    }
  });

  document.title = `${currentConfig.familyName} · Ganpati Invitation`;

  set("locationDirections", currentConfig.mapUrl);

  const mapEmbed = $("#mapEmbed");
  if (mapEmbed) {
    mapEmbed.src = currentConfig.mapEmbedUrl ||
      `https://www.google.com/maps?q=${encodeURIComponent(currentConfig.venueAddress)}&z=14&output=embed`;
  }

  $("#inviteLabel").textContent =
    type === "mandal" ? "CORDIALLY INVITES YOU FOR DARSHAN" : "CORDIALLY INVITES YOU TO CELEBRATE";
  $("#welcomeHeading").textContent =
    type === "mandal" ? "You are warmly invited for Darshan" : "You are warmly invited";

  loadSchedule();
  setupWhatsApp();
  startCountdown();
}

/* ============================================================
   SCHEDULE
============================================================ */

function loadSchedule() {
  const list = $("#scheduleList");
  list.innerHTML = "";

  (config.schedule || []).forEach((item, index) => {
    const article = document.createElement("article");
    article.className = "timeline-item reveal";
    article.style.transitionDelay = `${index * 110}ms`;

    article.innerHTML = `
      <div class="timeline-dot">${escapeHTML(item.icon || "ॐ")}</div>
      <div>
        <span class="timeline-time">${escapeHTML(item.time)}</span>
        <strong class="timeline-title">${escapeHTML(item.title)}</strong>
      </div>
    `;

    list.appendChild(article);
  });

  $$("#scheduleList .timeline-item").forEach(el => observer.observe(el));
}

/* ============================================================
   COUNTDOWN
============================================================ */

let countdownTimer;

function startCountdown() {
  clearInterval(countdownTimer);

  const target = new Date(currentConfig.eventStart).getTime();
  const end    = new Date(currentConfig.eventEnd).getTime();

  if (!Number.isFinite(target)) return;

  function update() {
    const now = Date.now();
    let difference = target - now;

    if (now >= target && (!Number.isFinite(end) || now <= end)) {
      difference = 0;
      $("#countdownStatus").textContent = "Bappa is here — come for Darshan! 🙏";
    } else if (Number.isFinite(end) && now > end) {
      difference = 0;
      $("#countdownStatus").textContent = "Thank you for celebrating with Bappa. 🙏";
    } else {
      $("#countdownStatus").textContent = "Every moment brings us closer to Bappa.";
    }

    const days    = Math.floor(difference / 86400000);
    const hours   = Math.floor((difference % 86400000) / 3600000);
    const minutes = Math.floor((difference % 3600000) / 60000);
    const seconds = Math.floor((difference % 60000) / 1000);

    $("#days").textContent    = String(Math.max(0, days)).padStart(2, "0");
    $("#hours").textContent   = String(Math.max(0, hours)).padStart(2, "0");
    $("#minutes").textContent = String(Math.max(0, minutes)).padStart(2, "0");
    $("#seconds").textContent = String(Math.max(0, seconds)).padStart(2, "0");
  }

  update();
  countdownTimer = setInterval(update, 1000);
}

/* ============================================================
   WHATSAPP
============================================================ */

function setupWhatsApp() {
  const number = String(currentConfig.whatsappNumber || "").replace(/\D/g, "");
  const message = encodeURIComponent(
    `Namaste 🙏 Thank you for inviting me for Ganpati Darshan at ${currentConfig.familyName}. Ganpati Bappa Morya! 🙏`
  );

  if (number && $("#rsvpButton")) {
    $("#rsvpButton").href = `https://wa.me/${number}?text=${message}`;
  }
}

/* ============================================================
   OPEN INVITATION
============================================================ */

$("#openInvitation").addEventListener("click", async () => {
  $("#welcomeScreen").classList.add("opened");
  $("#welcomeScreen").setAttribute("aria-hidden", "true");
  $("#mainContent").setAttribute("aria-hidden", "false");
  document.body.classList.remove("locked");
  document.body.classList.add("entered");

  $("#musicButton").classList.add("visible");
  $("#navBar").classList.add("visible");

  const music = $("#ganpatiMusic");

  try {
    await music.play();
    $("#musicButton").classList.add("playing");
  } catch {
    console.log("Music needs user interaction.");
  }

  createPetals(25);

  setTimeout(() => {
    $(".hero-content")?.classList.add("in-view");
  }, 400);
});

/* ============================================================
   MUSIC
============================================================ */

$("#musicButton").addEventListener("click", () => {
  const music = $("#ganpatiMusic");

  if (music.paused) {
    music.play();
    $("#musicButton").classList.add("playing");
    $("#musicButton").classList.remove("muted");
  } else {
    music.pause();
    $("#musicButton").classList.remove("playing");
    $("#musicButton").classList.add("muted");
  }
});

/* ============================================================
   PETALS
============================================================ */

function createPetals(count = 10) {
  const container = $("#petals");

  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const petal = document.createElement("span");
      petal.className = "petal";
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.setProperty("--drift", `${Math.random() * 180 - 90}px`);
      petal.style.animationDuration = `${6 + Math.random() * 5}s`;
      container.appendChild(petal);

      setTimeout(() => petal.remove(), 12000);
    }, i * 90);
  }
}

setInterval(() => {
  if (!document.hidden && !document.body.classList.contains("locked")) {
    createPetals(2);
  }
}, 3500);

/* ============================================================
   SCROLL REVEAL
============================================================ */

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

$$(".reveal").forEach(el => observer.observe(el));

/* ============================================================
   GALLERY PHOTOS
   Drop your own JPG/PNG files into  public/assets/photos/
   (name them 1.jpg, 2.jpg, 3.jpg… to control the order).
   They are loaded automatically; if the folder is empty the
   built-in placeholder artwork stays.
============================================================ */

async function loadGalleryPhotos() {
  const grid = $(".gallery-grid");
  if (!grid) return;

  let photos = [];
  try {
    const response = await fetch("/api/photos", { headers: { Accept: "application/json" } });
    if (response.ok) photos = await response.json();
  } catch {
    return; /* offline / static host → keep placeholders */
  }

  if (!Array.isArray(photos) || photos.length === 0) return;

  grid.innerHTML = "";

  photos.forEach((src, index) => {
    const figure = document.createElement("figure");
    figure.className = "gallery-item reveal";
    /* 6-cell rhythm per 2-row band on desktop: tall, s, s, wide, s, s */
    if (index % 6 === 0) figure.classList.add("tall");
    if (index % 6 === 3) figure.classList.add("wide");

    const fileName = decodeURIComponent(src.split("/").pop()).replace(/\.[^.]+$/, "");
    let caption = fileName.replace(/[-_]+/g, " ").trim();
    if (!caption || /^\d+$/.test(caption)) caption = `Darshan ${index + 1}`;
    caption = caption.charAt(0).toUpperCase() + caption.slice(1);

    const img = document.createElement("img");
    img.src = src;
    img.alt = caption;
    img.loading = "lazy";
    img.decoding = "async";

    const figcaption = document.createElement("figcaption");
    figcaption.textContent = caption;

    figure.append(img, figcaption);
    grid.appendChild(figure);
  });

  $$(".gallery-item", grid).forEach(el => observer.observe(el));
}

/* ============================================================
   SHARE INVITATION
============================================================ */

async function shareInvitation() {
  const shareData = {
    title: document.title,
    text: `${currentConfig.familyName} invites you for Ganpati Darshan 🙏`,
    url: window.location.href
  };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
    } else {
      await navigator.clipboard.writeText(window.location.href);
      showToast("Invitation link copied!");
    }
  } catch {}
}

$("#shareButton").addEventListener("click", shareInvitation);
$("#navShare").addEventListener("click", shareInvitation);

/* ============================================================
   SHARE LOCATION
============================================================ */

$("#shareLocation").addEventListener("click", async () => {
  const data = {
    title: `${currentConfig.familyName} - Ganpati Darshan`,
    text: `📍 Ganpati Darshan Location\n\n${currentConfig.venueName}\n${currentConfig.venueAddress}\n\nOpen Google Maps:\n${currentConfig.mapUrl}`,
    url: currentConfig.mapUrl
  };

  try {
    if (navigator.share) {
      await navigator.share(data);
    } else {
      await navigator.clipboard.writeText(currentConfig.mapUrl);
      showToast("Google Maps location copied!");
    }
  } catch {}
});

/* ============================================================
   CALENDAR
============================================================ */

$("#calendarButton").addEventListener("click", () => {
  const start = new Date(currentConfig.eventStart);
  const end   = new Date(currentConfig.eventEnd);

  if (!Number.isFinite(start.getTime()) || !Number.isFinite(end.getTime())) {
    showToast("Please set valid event dates.");
    return;
  }

  const format = date =>
    date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Ganpati Invitation//EN",
    "BEGIN:VEVENT",
    `DTSTART:${format(start)}`,
    `DTEND:${format(end)}`,
    `SUMMARY:Ganpati Darshan - ${currentConfig.familyName}`,
    `LOCATION:${currentConfig.venueName}, ${currentConfig.venueAddress}`,
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar" });
  const url  = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "ganpati-invitation.ics";
  link.click();

  URL.revokeObjectURL(url);
  showToast("Calendar invitation created!");
});

/* ============================================================
   TOAST
============================================================ */

let toastTimer;

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
}

/* ============================================================
   INITIAL LOAD
============================================================ */

window.addEventListener("load", () => {
  setTimeout(() => {
    $("#loader").classList.add("hidden");
  }, 700);

  loadInvitation(selectedType);
  loadGalleryPhotos();
});

})();