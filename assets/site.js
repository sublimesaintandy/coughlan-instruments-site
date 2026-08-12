(() => {
  document.documentElement.classList.add('js');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const track = (event, properties = {}) => {
    window.dispatchEvent(new CustomEvent('coughlan:analytics', {
      detail: { event, ...properties }
    }));
  };

  const header = document.querySelector('[data-header]');
  const updateHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 18);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  document.querySelectorAll('[data-track]').forEach((element) => {
    element.addEventListener('click', () => track(element.dataset.track));
  });

  const revealItems = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -7% 0px', threshold: 0.08 });
    revealItems.forEach((item) => observer.observe(item));
  }

  const audioCards = [...document.querySelectorAll('[data-audio-card]')];
  const formatTime = (seconds) => {
    if (!Number.isFinite(seconds)) return '00:00';
    const minutes = Math.floor(seconds / 60);
    const remainder = Math.floor(seconds % 60);
    return `${String(minutes).padStart(2, '0')}:${String(remainder).padStart(2, '0')}`;
  };

  const pauseOtherAudio = (activeAudio) => {
    audioCards.forEach((card) => {
      const audio = card.querySelector('audio');
      if (audio !== activeAudio && !audio.paused) audio.pause();
    });
  };

  audioCards.forEach((card) => {
    const audio = card.querySelector('audio');
    const playButton = card.querySelector('.audio-play');
    const playSymbol = card.querySelector('.play-symbol');
    const restartButton = card.querySelector('.audio-restart');
    const progress = card.querySelector('.audio-progress');
    const time = card.querySelector('.audio-time');
    const name = card.dataset.trackName || 'audio preview';
    let hasTrackedPlay = false;

    const updateProgress = () => {
      const duration = Number.isFinite(audio.duration) ? audio.duration : 0;
      const played = Math.max(0, Math.min(1, duration > 0 ? audio.currentTime / duration : 0));
      progress.value = String(Math.round(played * 1000));
      progress.style.setProperty('--played', `${played * 100}%`);
      playButton.style.setProperty('--progress', `${played * 360}deg`);
      time.textContent = `${formatTime(audio.currentTime)} / ${formatTime(duration)}`;
    };

    const updatePlayingState = () => {
      const isPlaying = !audio.paused && !audio.ended;
      card.classList.toggle('is-playing', isPlaying);
      playSymbol.textContent = isPlaying ? 'Ⅱ' : '▶';
      playButton.setAttribute('aria-label', `${isPlaying ? 'Pause' : 'Play'} ${name}`);
    };

    playButton.addEventListener('click', async () => {
      if (audio.paused || audio.ended) {
        pauseOtherAudio(audio);
        try {
          await audio.play();
          if (!hasTrackedPlay) {
            track('audio_start', { preview: name });
            hasTrackedPlay = true;
          }
        } catch {
          card.classList.remove('is-playing');
        }
      } else {
        audio.pause();
      }
    });

    restartButton.addEventListener('click', async () => {
      pauseOtherAudio(audio);
      audio.currentTime = 0;
      try { await audio.play(); } catch { updatePlayingState(); }
      track('audio_restart', { preview: name });
    });

    progress.addEventListener('input', () => {
      if (Number.isFinite(audio.duration)) {
        audio.currentTime = (Number(progress.value) / 1000) * audio.duration;
      }
    });

    audio.addEventListener('loadedmetadata', updateProgress);
    audio.addEventListener('durationchange', updateProgress);
    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('play', updatePlayingState);
    audio.addEventListener('pause', updatePlayingState);
    audio.addEventListener('ended', () => {
      updatePlayingState();
      updateProgress();
      track('audio_complete', { preview: name });
    });
    updateProgress();
    updatePlayingState();
  });

  const form = document.querySelector('#launch-form');
  if (!form) return;

  const email = form.querySelector('#email');
  const consent = form.querySelector('#marketing-consent');
  const status = form.querySelector('#form-status');
  const submit = form.querySelector('button[type="submit"]');
  const startedAt = form.querySelector('#form-started-at');
  const allowedAttribution = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
  const cleanValue = (value) => String(value || '').replace(/[<>]/g, '').trim().slice(0, 160);

  startedAt.value = String(Date.now());
  const search = new URLSearchParams(window.location.search);
  allowedAttribution.forEach((key) => {
    const field = form.elements.namedItem(key);
    if (field) field.value = cleanValue(search.get(key));
  });

  const showStatus = (message, type = '') => {
    status.textContent = message;
    status.className = `form-status${type ? ` is-${type}` : ''}`;
  };

  const setLoading = (loading) => {
    form.classList.toggle('is-loading', loading);
    submit.disabled = loading;
    submit.setAttribute('aria-busy', String(loading));
  };

  const invalidMessage = () => {
    if (!email.validity.valid) {
      email.setAttribute('aria-invalid', 'true');
      email.focus();
      return 'Enter a valid email address to continue.';
    }
    email.removeAttribute('aria-invalid');
    if (!consent.checked) {
      consent.focus();
      return 'Please confirm that you agree to receive Radial Field launch emails.';
    }
    return '';
  };

  email.addEventListener('input', () => {
    email.removeAttribute('aria-invalid');
    if (status.classList.contains('is-error')) showStatus('');
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const validationError = invalidMessage();
    if (validationError) {
      showStatus(validationError, 'error');
      track('registration_invalid');
      return;
    }

    const data = new FormData(form);
    const payload = {
      email: cleanValue(data.get('email')).toLowerCase(),
      consent: data.get('consent') === 'yes',
      consentVersion: cleanValue(data.get('consentVersion')),
      formStartedAt: Number(data.get('formStartedAt')),
      website: cleanValue(data.get('website')),
      source: cleanValue(data.get('source'))
    };
    allowedAttribution.forEach((key) => { payload[key] = cleanValue(data.get(key)); });

    setLoading(true);
    showStatus('');
    try {
      const endpoint = window.COUGHLAN_SUBSCRIBE_ENDPOINT || form.dataset.endpoint;
      const response = await fetch(endpoint, {
        method: 'POST',
        mode: 'cors',
        credentials: 'omit',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload)
      });
      const result = await response.json().catch(() => ({}));

      if (response.ok && (result.status === 'pending' || response.status === 202)) {
        showStatus('Check your inbox for the confirmation link. You will only join the list after you confirm.', 'success');
        track('registration_success');
        form.reset();
        startedAt.value = String(Date.now());
      } else if (response.status === 409 || result.status === 'duplicate') {
        showStatus('That address is already registered or awaiting confirmation. Check your inbox, or try again later.', 'success');
        track('registration_duplicate');
      } else if (response.status === 400 || result.status === 'invalid') {
        showStatus('Please check the email address and consent box, then try again.', 'error');
        email.setAttribute('aria-invalid', 'true');
      } else if (response.status === 429 || result.status === 'rate_limited') {
        showStatus('Too many registration attempts were received. Please wait a minute before trying again.', 'error');
      } else {
        throw new Error('subscription service unavailable');
      }
    } catch {
      showStatus('The launch-list service is temporarily unavailable. Your details were not stored—please try again later.', 'error');
      track('registration_service_error');
    } finally {
      setLoading(false);
    }
  });
})();
