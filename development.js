(() => {
const projects = window.developmentProjects || [];
const results = document.querySelector('#development-results');
const emptyMessage = document.querySelector('#project-empty');
const resultCount = document.querySelector('#project-result-count');
const activeFilterLabel = document.querySelector('#project-active-filter');
const dateNote = document.querySelector('#project-date-note');
const dateFrom = document.querySelector('#project-date-from');
const dateTo = document.querySelector('#project-date-to');
const showMissingDates = document.querySelector('#project-date-missing');
const numberFormat = new Intl.NumberFormat('bn-BD', { useGrouping: false });
const categoryCounts = projects.reduce((counts, project) => {
  counts[project.category] = (counts[project.category] || 0) + 1;
  return counts;
}, { approved: 0 });
const categoryLabels = {
  all: 'সব প্রকল্প',
  complete: 'সম্পূর্ণ',
  ongoing: 'চলমান',
  approved: 'অনুমোদিত',
  upcoming: 'আগামী প্রকল্প'
};
let activeCategory = 'all';

const formatDate = (date) => new Intl.DateTimeFormat('bn-BD', {
  day: 'numeric',
  month: 'long',
  year: 'numeric'
}).format(new Date(`${date}T00:00:00`));

const createProjectCard = (project) => {
  const card = document.createElement('article');
  card.className = `project-card project-card-${project.category}`;

  const meta = document.createElement('div');
  meta.className = 'project-card-meta';
  const number = document.createElement('span');
  number.className = 'project-card-number';
  number.textContent = project.number;
  const status = document.createElement('span');
  status.className = 'project-card-status';
  status.textContent = project.statusLabel;
  meta.append(number, status);

  const title = document.createElement('h2');
  title.textContent = project.title;

  const description = document.createElement('p');
  description.className = 'project-card-description';
  description.textContent = project.description || '';

  const footer = document.createElement('div');
  footer.className = 'project-card-footer';
  const category = document.createElement('span');
  category.textContent = project.categoryLabel;
  const date = document.createElement(project.date ? 'time' : 'span');
  date.className = project.date ? 'project-card-date' : 'project-card-date is-missing';
  date.textContent = project.date ? formatDate(project.date) : 'তারিখ মিসিং';
  if (project.date) date.dateTime = project.date;
  footer.append(category, date);
  card.append(meta, title, description, footer);
  return card;
};

const createHomeSlide = (project) => {
  const card = document.createElement('article');
  card.className = `development-card development-${project.category}`;
  const meta = document.createElement('div');
  meta.className = 'development-meta';
  const number = document.createElement('span');
  number.className = 'development-no';
  number.textContent = project.number;
  const status = document.createElement('span');
  status.className = 'development-status';
  status.textContent = project.statusLabel;
  meta.append(number, status);
  const title = document.createElement('h3');
  title.textContent = project.title;
  const description = document.createElement('p');
  description.className = 'development-description';
  description.textContent = project.description || '';
  const stages = document.createElement('ol');
  stages.className = 'development-stages';
  stages.setAttribute('aria-label', 'প্রকল্পের ধাপ');
  const stageLabels = ['আগামী', 'চলমান', 'সম্পন্ন'];
  const currentStage = { upcoming: 0, ongoing: 1, complete: 2 }[project.category] ?? 0;
  stageLabels.forEach((label, index) => {
    const stage = document.createElement('li');
    stage.textContent = label;
    if (index < currentStage) stage.classList.add('is-complete');
    if (index === currentStage) {
      stage.classList.add('is-current');
      stage.setAttribute('aria-current', 'step');
    }
    stages.append(stage);
  });
  card.append(meta, title, description, stages);
  return card;
};

const renderProjects = () => {
  const from = dateFrom.value;
  const to = dateTo.value;
  const invalidRange = from && to && from > to;
  const rangeActive = Boolean(from || to);
  const filteredProjects = projects.filter((project) => {
    if (activeCategory !== 'all' && project.category !== activeCategory) return false;
    const hasDate = Boolean(project.date);
    if (showMissingDates.checked && !hasDate) return true;
    if (!hasDate && rangeActive) return false;
    if (!hasDate) return !showMissingDates.checked;
    if (showMissingDates.checked && !rangeActive) return false;
    if (from && project.date < from) return false;
    if (to && project.date > to) return false;
    return true;
  }).filter(() => !invalidRange);

  results.replaceChildren(...filteredProjects.map(createProjectCard));
  resultCount.textContent = `${numberFormat.format(filteredProjects.length)}টি প্রকল্প`;
  activeFilterLabel.textContent = categoryLabels[activeCategory];
  emptyMessage.hidden = filteredProjects.length > 0;
  dateNote.textContent = invalidRange
    ? 'শুরুর তারিখ শেষ তারিখের পরে হতে পারে না।'
    : `${numberFormat.format(projects.filter((project) => !project.date).length)}টি প্রকল্পের তারিখ মিসিং।`;
};

document.querySelectorAll('[data-development-count]').forEach((count) => {
  count.textContent = numberFormat.format(categoryCounts[count.dataset.developmentCount] || 0);
});
document.querySelectorAll('[data-project-filter]').forEach((button) => {
  const count = document.querySelector(`#count-${button.dataset.projectFilter}`);
  if (count) count.textContent = numberFormat.format(button.dataset.projectFilter === 'all' ? projects.length : categoryCounts[button.dataset.projectFilter] || 0);
});

document.querySelectorAll('[data-project-filter]').forEach((button) => {
  button.addEventListener('click', () => {
    activeCategory = button.dataset.projectFilter;
    document.querySelectorAll('[data-project-filter]').forEach((filterButton) => {
      filterButton.setAttribute('aria-pressed', String(filterButton === button));
    });
    renderProjects();
  });
});
if (results) {
  [dateFrom, dateTo, showMissingDates].forEach((control) => control.addEventListener('input', renderProjects));
  document.querySelector('#project-reset').addEventListener('click', () => {
    activeCategory = 'all';
    dateFrom.value = '';
    dateTo.value = '';
    showMissingDates.checked = false;
    document.querySelectorAll('[data-project-filter]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.projectFilter === 'all'));
    });
    renderProjects();
  });
  renderProjects();
}

const homeSlider = document.querySelector('#development-slider');
if (homeSlider) {
  const position = document.querySelector('#development-position');
  const progress = document.querySelector('#development-progress-bar');
  const toggle = document.querySelector('[data-development-toggle]');
  const pauseIcon = toggle.querySelector('[data-development-icon="pause"]');
  const playIcon = toggle.querySelector('[data-development-icon="play"]');
  let activeIndex = 0;
  let isPaused = false;
  let autoplayTimer;
  const renderSlide = () => {
    if (!projects.length) return;
    homeSlider.replaceChildren(createHomeSlide(projects[activeIndex]));
    position.textContent = `${numberFormat.format(activeIndex + 1)} / ${numberFormat.format(projects.length)}`;
    progress.classList.remove('is-playing');
    void progress.offsetWidth;
    if (!isPaused) progress.classList.add('is-playing');
  };
  const startAutoplay = () => {
    window.clearInterval(autoplayTimer);
    if (!isPaused && projects.length > 1) {
      autoplayTimer = window.setInterval(() => changeSlide(1), 6000);
    }
  };
  const changeSlide = (step) => {
    activeIndex = (activeIndex + step + projects.length) % projects.length;
    renderSlide();
    startAutoplay();
  };
  document.querySelectorAll('[data-development-step]').forEach((button) => {
    button.addEventListener('click', () => changeSlide(Number(button.dataset.developmentStep)));
  });
  toggle.addEventListener('click', () => {
    isPaused = !isPaused;
    toggle.setAttribute('aria-label', isPaused ? 'স্লাইড চালু করুন' : 'স্লাইড থামান');
    toggle.title = isPaused ? 'স্লাইড চালু করুন' : 'স্লাইড থামান';
    pauseIcon.hidden = isPaused;
    playIcon.hidden = !isPaused;
    renderSlide();
    startAutoplay();
  });
  renderSlide();
  startAutoplay();
}
})();
