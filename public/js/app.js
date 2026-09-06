(() => {

"use strict";

const config = window.INVITATION_CONFIG;

const $ = (s, p = document) => p.querySelector(s);

const $$ = (s, p = document) =>
  [...p.querySelectorAll(s)];


let selectedType = config.invitationType || "home";

let currentConfig = config[selectedType];



/* ============================================
   HTML ESCAPE
============================================ */

function escapeHTML(value) {

  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

}



/* ============================================
   LOAD CONTENT
============================================ */

function loadInvitation(type) {

  selectedType = type;

  currentConfig = config[type];

  if (!currentConfig) return;


  $$("[data-field]").forEach(node => {

    const field = node.dataset.field;

    if (
      Object.prototype.hasOwnProperty.call(
        currentConfig,
        field
      )
    ) {

      node.textContent =
        currentConfig[field] || "";

    }

  });


  document.title =
    `${currentConfig.familyName} · Ganpati Invitation`;


  $("#directionsButton").href =
    currentConfig.mapUrl;


  $("#locationDirections").href =
    currentConfig.mapUrl;


  if (type === "mandal") {

    $("#inviteLabel").textContent =
      "CORDIALLY INVITES YOU FOR DARSHAN";

    $("#welcomeHeading").textContent =
      "You are warmly invited for Darshan";

  } else {

    $("#inviteLabel").textContent =
      "CORDIALLY INVITES YOU TO CELEBRATE";

    $("#welcomeHeading").textContent =
      "You are warmly invited";

  }


  loadSchedule();

  setupWhatsApp();

  startCountdown();

}



/* ============================================
   SCHEDULE
============================================ */

function loadSchedule() {

  const list = $("#scheduleList");

  list.innerHTML = "";

  (config.schedule || []).forEach(
    (item, index) => {

      const article =
        document.createElement("article");

      article.className =
        "timeline-item reveal";

      article.style.transitionDelay =
        `${index * 100}ms`;

      article.innerHTML = `

        <div class="timeline-dot">
          ${escapeHTML(item.icon || "ॐ")}
        </div>

        <div>
          <span class="timeline-time">
            ${escapeHTML(item.time)}
          </span>

          <strong class="timeline-title">
            ${escapeHTML(item.title)}
          </strong>
        </div>

      `;

      list.appendChild(article);

    }
  );

}



/* ============================================
   COUNTDOWN
============================================ */

let countdownTimer;

function startCountdown() {

  clearInterval(countdownTimer);

  const target =
    new Date(currentConfig.eventStart).getTime();

  const end =
    new Date(currentConfig.eventEnd).getTime();

  if (!Number.isFinite(target)) return;


  function update() {

    const now = Date.now();

    let difference =
      target - now;


    if (
      now >= target &&
      (!Number.isFinite(end) || now <= end)
    ) {

      difference = 0;

      $("#countdownStatus").textContent =
        "Bappa is here — come for Darshan! 🙏";

    }

    else if (
      Number.isFinite(end) &&
      now > end
    ) {

      difference = 0;

      $("#countdownStatus").textContent =
        "Thank you for celebrating with Bappa. 🙏";

    }

    else {

      $("#countdownStatus").textContent =
        "Every moment brings us closer to Bappa.";

    }


    const days =
      Math.floor(difference / 86400000);

    const hours =
      Math.floor(
        (difference % 86400000) / 3600000
      );

    const minutes =
      Math.floor(
        (difference % 3600000) / 60000
      );

    const seconds =
      Math.floor(
        (difference % 60000) / 1000
      );


    $("#days").textContent =
      String(Math.max(0, days)).padStart(2, "0");

    $("#hours").textContent =
      String(Math.max(0, hours)).padStart(2, "0");

    $("#minutes").textContent =
      String(Math.max(0, minutes)).padStart(2, "0");

    $("#seconds").textContent =
      String(Math.max(0, seconds)).padStart(2, "0");

  }


  update();

  countdownTimer =
    setInterval(update, 1000);

}



/* ============================================
   WHATSAPP
============================================ */

function setupWhatsApp() {

  const number =
    String(currentConfig.whatsappNumber || "")
      .replace(/\D/g, "");


  const message =
    encodeURIComponent(
      `Namaste 🙏 Thank you for inviting me for Ganpati Darshan at ${currentConfig.familyName}. Ganpati Bappa Morya! 🙏`
    );


  if (number) {

    $("#rsvpButton").href =
      `https://wa.me/${number}?text=${message}`;

  }

}



/* ============================================
   TYPE SELECTION
============================================ */

$$(".type-card").forEach(button => {

  button.addEventListener(
    "click",
    () => {

      $$(".type-card")
        .forEach(b =>
          b.classList.remove("active")
        );

      button.classList.add("active");

      loadInvitation(
        button.dataset.type
      );

    }
  );

});



/* ============================================
   OPEN INVITATION
============================================ */

$("#openInvitation")
  .addEventListener("click", async () => {

    $("#welcomeScreen")
      .classList.add("opened");

    $("#mainContent")
      .setAttribute("aria-hidden", "false");

    document.body.classList.remove("locked");

    $("#musicButton")
      .classList.add("visible");


    const music =
      $("#ganpatiMusic");


    try {

      await music.play();

      $("#musicButton")
        .classList.add("playing");

    }

    catch {

      console.log(
        "Music needs user interaction."
      );

    }


    createPetals(25);

    setTimeout(() => {

      $(".hero-content")
        ?.classList.add("in-view");

    }, 300);

  });



/* ============================================
   MUSIC
============================================ */

$("#musicButton")
  .addEventListener("click", () => {

    const music =
      $("#ganpatiMusic");


    if (music.paused) {

      music.play();

      $("#musicButton")
        .classList.add("playing");

    }

    else {

      music.pause();

      $("#musicButton")
        .classList.remove("playing");

    }

  });



/* ============================================
   PETALS
============================================ */

function createPetals(count = 10) {

  if (window.matchMedia?.("(pointer: coarse)").matches) {
    count = Math.max(2, Math.ceil(count / 2));
  }

  const container =
    $("#petals");


  for (let i = 0; i < count; i++) {

    setTimeout(() => {

      const petal =
        document.createElement("span");

      petal.className = "petal";

      petal.style.left =
        `${Math.random() * 100}%`;

      petal.style.setProperty(
        "--drift",
        `${Math.random() * 180 - 90}px`
      );

      petal.style.animationDuration =
        `${6 + Math.random() * 5}s`;

      container.appendChild(petal);


      setTimeout(
        () => petal.remove(),
        12000
      );

    }, i * 100);

  }

}


setInterval(() => {

  if (
    !document.hidden &&
    !document.body.classList.contains("locked")
  ) {

    createPetals(2);

  }

}, 3500);



/* ============================================
   SCROLL REVEAL
============================================ */

const observer =
  new IntersectionObserver(
    entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target
            .classList.add("in-view");

          observer.unobserve(
            entry.target
          );

        }

      });

    },
    {
      threshold: 0.12
    }
  );


$$(".reveal")
  .forEach(el =>
    observer.observe(el)
  );



/* ============================================
   SHARE INVITATION
============================================ */

$("#shareButton")
  .addEventListener("click", async () => {

    const shareData = {

      title: document.title,

      text:
        `${currentConfig.familyName} invites you for Ganpati Darshan 🙏`,

      url:
        window.location.href

    };


    try {

      if (navigator.share) {

        await navigator.share(
          shareData
        );

      }

      else {

        await navigator.clipboard
          .writeText(
            window.location.href
          );

        showToast(
          "Invitation link copied!"
        );

      }

    }

    catch {}

  });



/* ============================================
   SHARE LOCATION
============================================ */

$("#shareLocation")
  .addEventListener("click", async () => {

    const data = {

      title:
        `${currentConfig.familyName} - Ganpati Darshan`,

      text:
        `📍 Ganpati Darshan Location\n\n${currentConfig.venueName}\n${currentConfig.venueAddress}\n\nOpen Google Maps:\n${currentConfig.mapUrl}`,

      url:
        currentConfig.mapUrl

    };


    try {

      if (navigator.share) {

        await navigator.share(data);

      }

      else {

        await navigator.clipboard
          .writeText(
            currentConfig.mapUrl
          );

        showToast(
          "Google Maps location copied!"
        );

      }

    }

    catch {}

  });



/* ============================================
   CALENDAR
============================================ */

$("#calendarButton")
  .addEventListener("click", () => {

    const start =
      new Date(currentConfig.eventStart);

    const end =
      new Date(currentConfig.eventEnd);


    if (
      !Number.isFinite(start.getTime()) ||
      !Number.isFinite(end.getTime())
    ) {

      showToast(
        "Please set valid event dates."
      );

      return;

    }


    const format =
      date =>
        date
          .toISOString()
          .replace(/[-:]/g, "")
          .replace(/\.\d{3}/, "");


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


    const blob =
      new Blob(
        [ics],
        {
          type:
            "text/calendar"
        }
      );


    const url =
      URL.createObjectURL(blob);


    const link =
      document.createElement("a");

    link.href = url;

    link.download =
      "ganpati-invitation.ics";

    link.click();


    URL.revokeObjectURL(url);

    showToast(
      "Calendar invitation created!"
    );

  });



/* ============================================
   TOAST
============================================ */

let toastTimer;

function showToast(message) {

  const toast =
    $("#toast");

  toast.textContent =
    message;

  toast.classList.add("show");


  clearTimeout(toastTimer);


  toastTimer =
    setTimeout(
      () =>
        toast.classList.remove("show"),
      3000
    );

}



/* ============================================
   INITIAL LOAD
============================================ */

window.addEventListener(
  "load",
  () => {

    setTimeout(() => {

      $("#loader")
        .classList.add("hidden");

    }, 700);


    loadInvitation(
      selectedType
    );

  }
);

})();