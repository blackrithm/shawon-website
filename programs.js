window.politicalPrograms = [];

(() => {
  const calendarStrip = document.querySelector('#program-calendar-days');
  const monthSelect = document.querySelector('#program-month');
  const yearSelect = document.querySelector('#program-year');
  const eventList = document.querySelector('#program-list');
  const eventCount = document.querySelector('#program-count');
  const emptyState = document.querySelector('#program-empty');
  const resultsTitle = document.querySelector('#program-results-title');
  const sortOrderLabel = document.querySelector('#program-sort-order');
  const allButton = document.querySelector('#program-show-all');
  const previousButton = document.querySelector('#program-previous-week');
  const nextButton = document.querySelector('#program-next-week');
  if (!calendarStrip || !monthSelect || !yearSelect || !eventList) return;

  const months = [
    'জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন',
    'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'
  ];
  const today = new Date();
  const programs = window.politicalPrograms
    .map((program, index) => ({ ...program, index, parsedDate: parseDate(program.date) }))
    .filter((program) => program.parsedDate);
  const programYears = programs.map((program) => program.parsedDate.getFullYear());
  const currentYear = today.getFullYear();
  const firstYear = Math.min(1980, ...programYears);
  const lastYear = Math.max(currentYear + 1, ...programYears);
  const state = {
    mode: 'all',
    selectedDate: '',
    weekStart: getWeekStart(today),
    month: today.getMonth(),
    year: currentYear
  };

  function parseDate(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
    const [year, month, day] = value.split('-').map(Number);
    const date = new Date(year, month - 1, day, 12);
    return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day ? date : null;
  }

  function toDateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function getWeekStart(date) {
    const start = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12);
    start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
    return start;
  }

  function formatDate(date, options = { day: 'numeric', month: 'long', year: 'numeric' }) {
    return new Intl.DateTimeFormat('bn-BD', options).format(date);
  }

  function populateSelectors() {
    monthSelect.replaceChildren(...months.map((month, index) => {
      const option = document.createElement('option');
      option.value = String(index);
      option.textContent = month;
      return option;
    }));

    const yearOptions = [];
    for (let year = lastYear; year >= firstYear; year -= 1) {
      const option = document.createElement('option');
      option.value = String(year);
      option.textContent = new Intl.NumberFormat('bn-BD', { useGrouping: false }).format(year);
      yearOptions.push(option);
    }
    yearSelect.replaceChildren(...yearOptions);
    syncSelectors();
  }

  function syncSelectors() {
    monthSelect.value = String(state.month);
    yearSelect.value = String(state.year);
  }

  function renderCalendar() {
    const days = [];
    const programDates = new Set(programs.map((program) => toDateKey(program.parsedDate)));
    for (let offset = 0; offset < 7; offset += 1) {
      const date = new Date(state.weekStart);
      date.setDate(date.getDate() + offset);
      const dateKey = toDateKey(date);
      const dayButton = document.createElement('button');
      dayButton.className = 'program-day';
      dayButton.type = 'button';
      dayButton.dataset.date = dateKey;
      dayButton.setAttribute('aria-pressed', String(state.selectedDate === dateKey));
      dayButton.setAttribute('aria-label', formatDate(date));
      if (state.selectedDate === dateKey) dayButton.classList.add('is-selected');
      if (toDateKey(today) === dateKey) dayButton.classList.add('is-today');

      const weekday = document.createElement('span');
      weekday.className = 'program-day-weekday';
      weekday.textContent = formatDate(date, { weekday: 'short' });
      const number = document.createElement('strong');
      number.textContent = new Intl.NumberFormat('bn-BD', { useGrouping: false }).format(date.getDate());
      dayButton.append(weekday, number);

      if (programDates.has(dateKey)) {
        const marker = document.createElement('span');
        marker.className = 'program-day-marker';
        marker.setAttribute('aria-hidden', 'true');
        dayButton.append(marker);
      }
      dayButton.addEventListener('click', () => {
        state.mode = 'date';
        state.selectedDate = dateKey;
        state.month = date.getMonth();
        state.year = date.getFullYear();
        syncSelectors();
        render();
      });
      days.push(dayButton);
    }
    calendarStrip.replaceChildren(...days);
    allButton?.setAttribute('aria-pressed', String(state.mode === 'all'));
  }

  function createProgramMedia(program) {
    const media = document.createElement('div');
    media.className = 'program-card-media';

    if (program.image) {
      const image = document.createElement('img');
      image.src = program.image;
      image.alt = program.imageAlt || program.title || 'প্রোগ্রামের ছবি';
      image.loading = 'lazy';
      media.append(image);
      return media;
    }

    const embedUrl = getEmbedUrl(program.video);
    if (embedUrl) {
      const frame = document.createElement('iframe');
      frame.src = embedUrl;
      frame.title = `${program.title || 'প্রোগ্রাম'} · ভিডিও`;
      frame.loading = 'lazy';
      frame.allow = 'autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share';
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      media.append(frame);
      return media;
    }

    const placeholder = document.createElement('p');
    placeholder.className = 'program-card-no-media';
    placeholder.textContent = 'ছবি বা ভিডিও যোগ হয়নি';
    media.append(placeholder);
    return media;
  }

  function getEmbedUrl(value) {
    if (typeof value !== 'string') return '';
    try {
      const url = new URL(value);
      const host = url.hostname.replace(/^www\./, '').toLowerCase();
      if (url.protocol !== 'https:') return '';
      if (host === 'facebook.com' && /\/videos?\/|\/reel\//.test(url.pathname)) {
        return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url.href)}&show_text=false&width=560`;
      }
      let videoId = '';
      if (host === 'youtu.be') videoId = url.pathname.split('/').filter(Boolean)[0] || '';
      if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
        videoId = url.pathname === '/watch'
          ? url.searchParams.get('v') || ''
          : url.pathname.match(/^\/(?:embed|shorts|live)\/([^/?]+)/)?.[1] || '';
      }
      return /^[\w-]{11}$/.test(videoId) ? `https://www.youtube-nocookie.com/embed/${videoId}` : '';
    } catch {
      return '';
    }
  }

  function createProgramCard(program) {
    const card = document.createElement('article');
    card.className = 'program-card';
    const heading = document.createElement('div');
    heading.className = 'program-card-heading';
    const date = document.createElement('time');
    date.dateTime = toDateKey(program.parsedDate);
    date.textContent = formatDate(program.parsedDate);
    const title = document.createElement('h2');
    title.textContent = program.title || 'রাজনৈতিক প্রোগ্রাম';
    heading.append(date, title);
    card.append(heading);

    if (program.description) {
      const description = document.createElement('p');
      description.className = 'program-card-description';
      description.textContent = program.description;
      card.append(description);
    }
    card.append(createProgramMedia(program));
    return card;
  }

  function getVisiblePrograms() {
    const filtered = programs.filter((program) => {
      if (state.mode === 'date') return toDateKey(program.parsedDate) === state.selectedDate;
      if (state.mode === 'period') {
        return program.parsedDate.getFullYear() === state.year && program.parsedDate.getMonth() === state.month;
      }
      return true;
    });
    return filtered.sort((first, second) => first.parsedDate - second.parsedDate || first.index - second.index);
  }

  function renderEvents() {
    const visiblePrograms = getVisiblePrograms();
    eventList.classList.toggle('program-grid-bottom-up', state.mode === 'all');
    eventCount.textContent = `${new Intl.NumberFormat('bn-BD').format(visiblePrograms.length)}টি প্রোগ্রাম`;
    if (state.mode === 'date') {
      resultsTitle.textContent = `${formatDate(parseDate(state.selectedDate))} · প্রোগ্রাম`;
    } else if (state.mode === 'period') {
      const formattedYear = new Intl.NumberFormat('bn-BD', { useGrouping: false }).format(state.year);
      resultsTitle.textContent = `${months[state.month]} ${formattedYear} · প্রোগ্রাম`;
    } else {
      resultsTitle.textContent = 'সব প্রোগ্রাম';
    }
    sortOrderLabel.hidden = state.mode !== 'all';
    eventList.replaceChildren(...visiblePrograms.map(createProgramCard));
    emptyState.hidden = visiblePrograms.length > 0;
    if (visiblePrograms.length === 0) {
      emptyState.textContent = state.mode === 'all'
        ? 'এখনও কোনো প্রোগ্রামের তথ্য যোগ করা হয়নি।'
        : 'এই তারিখে কোনো প্রোগ্রাম পাওয়া যায়নি।';
    }
  }

  function render() {
    renderCalendar();
    renderEvents();
  }

  function changeWeek(amount) {
    state.weekStart.setDate(state.weekStart.getDate() + amount * 7);
    if (state.mode === 'date') {
      const selectedDate = parseDate(state.selectedDate);
      selectedDate.setDate(selectedDate.getDate() + amount * 7);
      state.selectedDate = toDateKey(selectedDate);
      state.month = selectedDate.getMonth();
      state.year = selectedDate.getFullYear();
      syncSelectors();
    }
    render();
  }

  allButton?.addEventListener('click', () => {
    state.mode = 'all';
    state.selectedDate = '';
    state.weekStart = getWeekStart(today);
    state.month = today.getMonth();
    state.year = today.getFullYear();
    syncSelectors();
    render();
  });
  previousButton?.addEventListener('click', () => changeWeek(-1));
  nextButton?.addEventListener('click', () => changeWeek(1));
  monthSelect.addEventListener('change', () => {
    state.mode = 'period';
    state.selectedDate = '';
    state.month = Number(monthSelect.value);
    state.weekStart = getWeekStart(new Date(state.year, state.month, 1, 12));
    render();
  });
  yearSelect.addEventListener('change', () => {
    state.mode = 'period';
    state.selectedDate = '';
    state.year = Number(yearSelect.value);
    state.weekStart = getWeekStart(new Date(state.year, state.month, 1, 12));
    render();
  });

  populateSelectors();
  render();
})();
