// Delay (seconds) applied to hero animations on first load so they play after the preloader.
export const intro = { offset: 1.6 };
setTimeout(() => {
  intro.offset = 0;
}, 2600);
