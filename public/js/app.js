(() => {
  'use strict';

  const config = window.INVITATION_CONFIG || {};
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  function fillContent() {
    $$('[data-field]').forEach((node) => {
      const key = node.dataset.field;
      if (Object.prototype.hasOwnProperty.call(config, key)) {
        node.textContent = config[key] || '';
      }
    });

    document.title = `${config.familyName || 'Family'} · Ganpati Invitation`;

    const directions = config.mapUrl || '#';
    $('#directionsButton').href = directions;
    $('#locationDirections').href = directions;

    const scheduleList = $('#scheduleList');
    (config.schedule || []).forEach((item, index) => {
      const article = document.createElement('article');
      article.className = 'timeline-item';
      article.style.transitionDelay = `${index * 90}ms`;
      article.innerHTML = `
        <span class="timeline-time">${escapeHtml(item.time)}</span>
        <strong class="timeline-title">${escapeHtml(item.title)}</strong>
        <span class="timeline-icon">${escapeHtml(item.icon || 'ॐ')}</span>
      `;
      scheduleList.appendChild(article);
    });

    const captions = config.galleryCaptions || [];
    $$('#galleryGrid figcaption').forEach((caption, index) => {
      caption.textContent = captions[index] || `Celebration ${index + 1}`;
    });

    const rsvpButton = $('#rsvpButton');
    const phone = String(config.whatsappNumber || '').replace(/\D/g, '');
    const message = encodeURIComponent(
      `Namaste ${config.contactName || ''}, thank you for inviting us for Ganpati Darshan. 🙏`
    );
    if (phone) {
      rsvpButton.href = `https://wa.me/${phone}?text=${message}`;
    } else {
      rsvpButton.href = `https://wa.me/?text=${message}`;
      rsvpButton.addEventListener('click', () => showToast('Add your WhatsApp number in public/js/config.js'));
    }
  }

  function escapeHtml(value) {
    return String(value ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  }

  function startCountdown() {
    const target = new Date(config.eventStart).getTime();
    const end = new Date(config.eventEnd).getTime();
    const status = $('#countdownStatus');

    if (!Number.isFinite(target)) {
      status.textContent = 'Set a valid event date in config.js';
      return;
    }

    function update() {
      const now = Date.now();
      let difference = target - now;

      if (now >= target && (!Number.isFinite(end) || now <= end)) {
        difference = 0;
        status.textContent = 'Bappa is here—come for darshan!';
      } else if (Number.isFinite(end) && now > end) {
        difference = 0;
        status.textContent = 'Thank you for celebrating with us.';
      } else {
        status.textContent = 'Every moment brings us closer to Bappa.';
      }

      const values = {
        days: Math.floor(difference / 86400000),
        hours: Math.floor((difference % 86400000) / 3600000),
        minutes: Math.floor((difference % 3600000) / 60000),
        seconds: Math.floor((difference % 60000) / 1000),
      };

      Object.entries(values).forEach(([id, value]) => {
        $(`#${id}`).textContent = String(Math.max(0, value)).padStart(2, '0');
      });
    }

    update();
    setInterval(update, 1000);
  }

  function setupReveal() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: '0px 0px -40px' }
    );

    $$('.reveal, .timeline-item').forEach((item) => observer.observe(item));
  }

  let audioContext;
  let ambientTimer;
  let soundOn = false;

  function chime() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    audioContext ||= new AudioCtx();
    if (audioContext.state === 'suspended') audioContext.resume();

    const now = audioContext.currentTime;
    [523.25, 659.25, 783.99].forEach((frequency, index) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0, now + index * 0.12);
      gain.gain.linearRampToValueAtTime(0.075, now + index * 0.12 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.12 + 1.6);
      oscillator.connect(gain).connect(audioContext.destination);
      oscillator.start(now + index * 0.12);
      oscillator.stop(now + index * 0.12 + 1.7);
    });
  }

  function ambientPulse() {
    if (!soundOn) return;
    chime();
    ambientTimer = window.setTimeout(ambientPulse, 12500);
  }

  function toggleSound(force) {
    soundOn = typeof force === 'boolean' ? force : !soundOn;
    const button = $('#musicButton');
    button.classList.toggle('muted', !soundOn);
    button.setAttribute('aria-pressed', String(soundOn));
    if (ambientTimer) clearTimeout(ambientTimer);
    if (soundOn) ambientPulse();
  }

  function openInvitation() {
    $('#welcomeScreen').classList.add('opened');
    $('#mainContent').setAttribute('aria-hidden', 'false');
    $('#musicButton').classList.add('visible');
    document.body.classList.remove('locked');
    toggleSound(true);
    createPetalBurst(22);
    setTimeout(() => $('.hero-content')?.classList.add('in-view'), 250);
  }

  function createPetalBurst(count = 12) {
    const container = $('#petals');
    for (let i = 0; i < count; i += 1) {
      setTimeout(() => {
        const petal = document.createElement('span');
        petal.className = 'petal';
        petal.style.left = `${Math.random() * 100}%`;
        petal.style.setProperty('--drift', `${Math.round(Math.random() * 180 - 90)}px`);
        petal.style.animationDuration = `${6 + Math.random() * 6}s`;
        petal.style.transform = `rotate(${Math.random() * 360}deg)`;
        container.appendChild(petal);
        setTimeout(() => petal.remove(), 12500);
      }, i * 130);
    }
  }

  function startPetals() {
    window.setInterval(() => {
      if (!document.hidden && !document.body.classList.contains('locked')) createPetalBurst(2);
    }, 3500);
  }

  function downloadCalendar() {
    const start = new Date(config.eventStart);
    const end = new Date(config.eventEnd);
    if (!Number.isFinite(start.getTime()) || !Number.isFinite(end.getTime())) {
      showToast('Please add valid event dates in config.js');
      return;
    }

    const formatIcs = (date) => date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const safeText = (text) => String(text || '').replace(/([,;])/g, '\\$1').replace(/\n/g, '\\n');
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Ganpati Invitation//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      `UID:${Date.now()}@ganpati-invitation`,
      `DTSTAMP:${formatIcs(new Date())}`,
      `DTSTART:${formatIcs(start)}`,
      `DTEND:${formatIcs(end)}`,
      `SUMMARY:${safeText(`Ganpati Darshan - ${config.familyName}`)}`,
      `DESCRIPTION:${safeText(config.invitationMessage)}`,
      `LOCATION:${safeText(`${config.venueName}, ${config.venueAddress}`)}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ganpati-invitation.ics';
    link.click();
    URL.revokeObjectURL(url);
    showToast('Calendar file created');
  }

  async function shareInvitation() {
    const data = {
      title: document.title,
      text: `${config.familyName} invites you for Ganpati Darshan.`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(data);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        showToast('Invitation link copied');
      }
    } catch (error) {
      if (error?.name !== 'AbortError') showToast('Unable to share right now');
    }
  }

  let toastTimer;
  function showToast(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
  }

  document.addEventListener('DOMContentLoaded', () => {
    fillContent();
    startCountdown();
    setupReveal();
    startPetals();

    $('#openInvitation').addEventListener('click', openInvitation);
    $('#musicButton').addEventListener('click', () => toggleSound());
    $('#calendarButton').addEventListener('click', downloadCalendar);
    $('#shareButton').addEventListener('click', shareInvitation);
  });
})();
