const mediaItems = [
  {
    type: 'photo',
    title: 'সাভার ও আশুলিয়ার গণমানুষের নেতা মাননীয় সংসদ সদস্য ডাঃ দেওয়ান মোহাম্মদ সালাউদ্দিন বাবু ভাই এম এ সালাম স্কুলের মাঠ সংস্কারের পর আজ শিক্ষার্থীদের খেলার জন্য কিছু উপহার সামগ্রী পাঠায়।',
    description: 'পরিচিতি · পাথালিয়া, ওয়ার্ড ৫',
    src: '818261184_4670996249853075_6583782948217751015_n.jpg',
    alt: 'স্কুলের শিক্ষার্থীদের হাতে খেলাধুলার সামগ্রী তুলে দেওয়ার মুহূর্ত',
    date: ''
  },
  {
    type: 'photo',
    title: 'কুরগাও ক্রীড়া সংঘের উদ্যোগে ডে-নাইট মিনিবার ফুটবল টুর্নামেন্ট-২০২৬ সিজন - ০১ ফাইনাল খেলায় বিশেষ অতিথি হিসেবে উপস্থিত ছিলাম।',
    description: 'পাথালিয়া ইউনিয়ন · ওয়ার্ড ৫',
    src: '825273805_4679514925667874_5839129073919602686_n.jpg',
    alt: 'কুরগাও ক্রীড়া সংঘের উদ্যোগে ডে-নাইট মিনিবার ফুটবল টুর্নামেন্ট-২০২৬ সিজন - ০১ ফাইনাল খেলায় বিশেষ অতিথি হিসেবে উপস্থিত ছিলাম।',
    date: ''
  },
  {
    type: 'photo',
    kind: 'poster',
    title: 'ওয়ার্ড ৫-এর প্রচারপত্র',
    description: 'নির্বাচনী পোস্টার · ৫ নম্বর ওয়ার্ড',
    src: '5ward.jpg',
    alt: 'পাথালিয়া ইউনিয়নের ৫ নম্বর ওয়ার্ডের মেম্বার প্রার্থীর প্রচারপত্র',
    date: ''
  },
  {
    type: 'photo',
    kind: 'poster',
    title: 'পবিত্র রমজানের পোস্টার',
    description: 'পোস্টার · পাথালিয়া ইউনিয়ন',
    src: '508710659_4203145633304808_6364813347007253323_n.jpg',
    alt: 'পাথালিয়া ইউনিয়ন ছাত্রদলের পবিত্র রমজানের পোস্টার',
    date: ''
  },
  {
    type: 'photo',
    kind: 'poster',
    title: 'নির্বাচনী প্রচার পোস্টার',
    description: 'নির্বাচনী পোস্টার · ৫ নম্বর ওয়ার্ড',
    src: '509355734_4207610339525004_7745877339174610611_n.jpg',
    alt: 'ওয়ার্ড ৫-এর নির্বাচনী প্রচার পোস্টার',
    date: ''
  },
  {
    type: 'photo',
    kind: 'poster',
    title: 'নির্বাচনী বার্তা',
    description: 'ফটোকার্ড · ৫ নম্বর ওয়ার্ড',
    src: '575185120_4342937075992329_8696355186492329_n.jpg',
    alt: 'ধানের শীষের পক্ষে নির্বাচনী ফটোকার্ড',
    date: ''
  },
  {
    type: 'video',
    title: 'জাহিদুল ইসলাম শাওনের ভিডিও ১',
    description: 'YouTube · পাথালিয়া ইউনিয়ন',
    href: 'https://youtu.be/bjLEKEQXDeY?si=1cYGKJAvU3p5bVW1',
    date: ''
  },
  {
    type: 'video',
    title: 'জাহিদুল ইসলাম শাওনের ভিডিও ২',
    description: 'YouTube · পাথালিয়া ইউনিয়ন',
    href: 'https://youtu.be/BjlQCfgEyTw?si=fwymWUlNIqi46AYo',
    date: ''
  },
  {
    type: 'video',
    title: 'জাহিদুল ইসলাম শাওনের ভিডিও ৩',
    description: 'YouTube · পাথালিয়া ইউনিয়ন',
    href: 'https://youtu.be/6WATqn21qGQ?si=eOpJ7jdPcUMU3oBY',
    date: ''
  },
  {
    type: 'video',
    title: 'জাহিদুল ইসলাম শাওনের ভিডিও ৪',
    description: 'YouTube · পাথালিয়া ইউনিয়ন',
    href: 'https://youtu.be/8norIRHDiJA?si=i0R7gRRi0xuOHJWR',
    date: ''
  },
  {
    type: 'video',
    title: 'জাহিদুল ইসলাম শাওনের ভিডিও ৫',
    description: 'YouTube · পাথালিয়া ইউনিয়ন',
    href: 'https://youtu.be/2D5E0ozxiIc?si=lC40qKns1JVtF9Z7',
    date: ''
  },
  {
    type: 'video',
    title: 'জাহিদুল ইসলাম শাওনের ভিডিও ৬',
    description: 'YouTube · পাথালিয়া ইউনিয়ন',
    href: 'https://youtu.be/NJkB94eAGD4?si=gTSUwWfDMIJNn-ys',
    date: ''
  }
];
window.campaignMediaItems = mediaItems;

const results = document.querySelector('#gallery-results');
const searchInput = document.querySelector('#gallery-search');
const fromInput = document.querySelector('#date-from');
const toInput = document.querySelector('#date-to');
const sortInput = document.querySelector('#gallery-sort');
const countOutput = document.querySelector('#gallery-count');
const emptyState = document.querySelector('#gallery-empty');
const dateNote = document.querySelector('#date-note');
const tabs = [...document.querySelectorAll('.gallery-tabs button')];
const params = new URLSearchParams(window.location.search);
let activeType = ['photos', 'videos'].includes(params.get('type')) ? params.get('type') : 'all';

function formatDate(date) {
  return new Intl.DateTimeFormat('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${date}T00:00:00`));
}

function makePhotoCard(item) {
  const card = document.createElement('article');
  card.className = 'gallery-card';
  const media = document.createElement('div');
  media.className = 'gallery-card-media';
  const placeholder = document.createElement('div');
  placeholder.className = 'gallery-card-placeholder';
  placeholder.textContent = 'ছবি পাওয়া যায়নি';
  const image = document.createElement('img');
  image.src = item.src;
  image.alt = item.alt;
  image.loading = 'lazy';
  image.addEventListener('load', () => { placeholder.hidden = true; });
  image.addEventListener('error', () => { image.hidden = true; });
  media.append(placeholder, image);
  card.append(media);
  appendCardDetails(card, item);
  return card;
}

function makeVideoCard(item) {
  const card = document.createElement('article');
  card.className = 'gallery-card gallery-video-card';
  const media = document.createElement('div');
  media.className = 'gallery-card-media gallery-video-media';
  const player = createYouTubePlayer(item.href, item.title);
  if (player) media.append(player);
  else {
    const placeholder = document.createElement('div');
    placeholder.className = 'gallery-card-placeholder';
    placeholder.textContent = 'সরাসরি YouTube লিংক পাওয়া যায়নি';
    media.append(placeholder);
  }
  card.append(media);
  appendCardDetails(card, item);
  const source = document.createElement('a');
  source.href = item.href;
  source.target = '_blank';
  source.rel = 'noopener noreferrer';
  source.className = 'gallery-source-link';
  source.textContent = 'YouTube-এ খুলুন ↗';
  card.querySelector('.gallery-card-details').append(source);
  return card;
}

function getYouTubeVideoId(value) {
  try {
    const url = new URL(value);
    const host = url.hostname.replace(/^www\./, '').toLowerCase();
    let videoId = '';
    if (host === 'youtu.be') videoId = url.pathname.split('/').filter(Boolean)[0] || '';
    else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      if (url.pathname === '/watch') videoId = url.searchParams.get('v') || '';
      else videoId = url.pathname.match(/^\/(?:embed|shorts|live)\/([^/?]+)/)?.[1] || '';
    }
    return /^[\w-]{11}$/.test(videoId) ? videoId : '';
  } catch {
    return '';
  }
}

function createYouTubePlayer(value, title) {
  const videoId = getYouTubeVideoId(value);
  if (!videoId) return null;
  const iframe = document.createElement('iframe');
  iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}`;
  iframe.title = title;
  iframe.loading = 'lazy';
  iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  iframe.allowFullscreen = true;
  iframe.referrerPolicy = 'strict-origin-when-cross-origin';
  return iframe;
}

function makeHomePhotoCard(item) {
  const card = document.createElement('figure');
  card.className = 'media-photo';
  if (item.kind === 'poster') card.classList.add('media-poster');
  const placeholder = document.createElement('div');
  placeholder.className = 'image-fallback gallery-fallback';
  placeholder.setAttribute('aria-hidden', 'true');
  const placeholderText = document.createElement('span');
  placeholderText.textContent = 'ছবি লোড হচ্ছে';
  placeholder.append(placeholderText);
  const image = document.createElement('img');
  image.src = item.src;
  image.alt = item.alt;
  image.loading = 'lazy';
  image.addEventListener('load', () => { placeholder.hidden = true; });
  image.addEventListener('error', () => {
    image.hidden = true;
    placeholderText.textContent = 'ছবি পাওয়া যায়নি';
  });
  const caption = document.createElement('figcaption');
  const title = document.createElement('span');
  title.textContent = item.title;
  const location = document.createElement('span');
  location.textContent = item.description;
  caption.append(title, location);
  card.append(placeholder, image, caption);
  if (image.complete && image.naturalWidth > 0) placeholder.hidden = true;
  return card;
}

function makeHomeVideoCard(item) {
  const card = document.createElement('article');
  card.className = 'media-video';
  const player = createYouTubePlayer(item.href, item.title);
  if (player) {
    player.className = 'home-youtube-player';
    card.append(player);
  } else {
    const unavailable = document.createElement('p');
    unavailable.className = 'youtube-unavailable';
    unavailable.textContent = 'সরাসরি YouTube লিংক পাওয়া যায়নি';
    card.append(unavailable);
  }
  const footer = document.createElement('div');
  footer.className = 'video-card-footer';
  const label = document.createElement('span');
  label.textContent = item.description;
  const link = document.createElement('a');
  link.href = item.href;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = 'YouTube-এ খুলুন ↗';
  footer.append(label, link);
  card.append(footer);
  return card;
}

function renderHomeMedia() {
  const container = document.querySelector('#home-media-grid');
  if (!container) return;
  const photos = mediaItems.filter((item) => item.type === 'photo').slice(0, 2);
  const video = mediaItems.find((item) => item.type === 'video');
  const cards = photos.map(makeHomePhotoCard);
  if (video) cards.push(makeHomeVideoCard(video));
  container.replaceChildren(...cards);
}

window.createHomeMediaCard = (item) => {
  if (item.type === 'video') return makeHomeVideoCard(item);
  const card = makeHomePhotoCard(item);
  if (item.kind === 'poster') card.classList.add('media-poster');
  return card;
};

function appendCardDetails(card, item) {
  const details = document.createElement('div');
  details.className = 'gallery-card-details';
  const title = document.createElement('h2');
  title.textContent = item.title;
  const description = document.createElement('p');
  description.textContent = item.description;
  const date = document.createElement('time');
  date.className = 'gallery-card-date';
  if (item.date) {
    date.dateTime = item.date;
    date.textContent = formatDate(item.date);
  } else {
    date.textContent = 'তারিখ যোগ হয়নি';
  }
  details.append(title, description, date);
  card.append(details);
}

function getFilteredItems() {
  const query = searchInput.value.trim().toLocaleLowerCase('bn');
  const dateFrom = fromInput.value;
  const dateTo = toInput.value;
  return mediaItems
    .filter((item) => activeType === 'all' || (activeType === 'photos' ? item.type === 'photo' : item.type === 'video'))
    .filter((item) => !query || `${item.title} ${item.description}`.toLocaleLowerCase('bn').includes(query))
    .filter((item) => {
      if (!dateFrom && !dateTo) return true;
      if (!item.date) return false;
      return (!dateFrom || item.date >= dateFrom) && (!dateTo || item.date <= dateTo);
    })
    .sort((first, second) => {
      if (!first.date) return second.date ? 1 : 0;
      if (!second.date) return -1;
      return sortInput.value === 'newest'
        ? second.date.localeCompare(first.date)
        : first.date.localeCompare(second.date);
    });
}

function renderGallery() {
  const filteredItems = getFilteredItems();
  results.replaceChildren(...filteredItems.map((item) => item.type === 'photo' ? makePhotoCard(item) : makeVideoCard(item)));
  countOutput.textContent = `${filteredItems.length.toLocaleString('bn-BD')}টি ফলাফল`;
  emptyState.hidden = filteredItems.length > 0;
  dateNote.textContent = (fromInput.value || toInput.value) && mediaItems.some((item) => !item.date)
    ? 'তারিখ যোগ না করা মিডিয়া তারিখের ফিল্টারে দেখানো হয় না।'
    : '';
  tabs.forEach((tab) => {
    const selected = tab.dataset.type === activeType;
    tab.classList.toggle('active', selected);
    tab.setAttribute('aria-pressed', String(selected));
  });
}

renderHomeMedia();

if (results) {
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeType = tab.dataset.type;
      const nextParams = new URLSearchParams(window.location.search);
      if (activeType === 'all') nextParams.delete('type');
      else nextParams.set('type', activeType);
      const nextQuery = nextParams.toString();
      window.history.replaceState(null, '', `${window.location.pathname}${nextQuery ? `?${nextQuery}` : ''}`);
      renderGallery();
    });
  });

[searchInput, fromInput, toInput, sortInput].forEach((control) => control.addEventListener('input', renderGallery));
[searchInput, fromInput, toInput, sortInput].forEach((control) => control.addEventListener('change', renderGallery));
  fromInput.addEventListener('change', () => { toInput.min = fromInput.value; });
  toInput.addEventListener('change', () => { fromInput.max = toInput.value; });

  document.querySelector('#gallery-reset').addEventListener('click', () => {
    searchInput.value = '';
    fromInput.value = '';
    fromInput.removeAttribute('max');
    toInput.value = '';
    toInput.removeAttribute('min');
    sortInput.value = 'newest';
    activeType = 'all';
    window.history.replaceState(null, '', window.location.pathname);
    renderGallery();
  });

  renderGallery();
}
