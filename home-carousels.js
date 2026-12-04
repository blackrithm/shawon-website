(() => {
  const numberFormat = new Intl.NumberFormat('bn-BD', { useGrouping: false });
  const createCarousel = (container, controls, initialItems, createCard) => {
    if (!container || !controls || typeof createCard !== 'function') return null;

    const position = controls.querySelector('[data-carousel-position]');
    const previousButton = controls.querySelector('[data-carousel-step="-1"]');
    const nextButton = controls.querySelector('[data-carousel-step="1"]');
    let items = initialItems || [];
    let activeIndex = 0;
    let timer = null;

    const stopTimer = () => {
      window.clearInterval(timer);
      timer = null;
    };

    const update = () => {
      if (!items.length) {
        container.replaceChildren();
        controls.hidden = true;
        return;
      }
      activeIndex = (activeIndex + items.length) % items.length;
      const slide = createCard(items[activeIndex]);
      if (!slide) return;
      slide.classList.add('home-carousel-slide');
      container.replaceChildren(slide);
      container.classList.add('is-home-carousel');
      if (container.matches('#home-news .news-grid')) window.updateNewsEmbedWidths?.(container);
      if (container.matches('#home-activities')) window.updateActivityEmbedWidths?.();
      position.textContent = `${numberFormat.format(activeIndex + 1)} / ${numberFormat.format(items.length)}`;
      controls.hidden = items.length < 2;
    };

    const startTimer = () => {
      stopTimer();
      if (items.length > 1 && document.visibilityState !== 'hidden') {
        timer = window.setInterval(() => {
          activeIndex += 1;
          update();
        }, 5000);
      }
    };

    const move = (direction) => {
      activeIndex += direction;
      update();
      startTimer();
    };

    previousButton.addEventListener('click', () => move(-1));
    nextButton.addEventListener('click', () => move(1));
    update();
    startTimer();

    return {
      setItems(nextItems) {
        items = nextItems || [];
        activeIndex = 0;
        update();
        startTimer();
      },
      resume: startTimer,
      pause: stopTimer
    };
  };

  const carousels = [
    createCarousel(
      document.querySelector('#home-media-grid'),
      document.querySelector('[data-home-carousel-controls="media"]'),
      window.campaignMediaItems,
      window.createHomeMediaCard
    ),
    createCarousel(
      document.querySelector('#home-news .news-grid'),
      document.querySelector('[data-home-carousel-controls="news"]'),
      window.homeNewsItems || window.campaignNews,
      window.createHomeNewsCard
    ),
    createCarousel(
      document.querySelector('#home-activities'),
      document.querySelector('[data-home-carousel-controls="activities"]'),
      window.homeActivitiesItems,
      window.createHomeActivityCard
    )
  ].filter(Boolean);

  const newsCarousel = carousels[1];
  if (newsCarousel) {
    window.addEventListener('home-news-updated', (event) => {
      newsCarousel.setItems(event.detail.items);
    });
  }

  document.addEventListener('visibilitychange', () => {
    carousels.forEach((carousel) => {
      if (document.visibilityState === 'hidden') carousel.pause();
      else carousel.resume();
    });
  });
})();
