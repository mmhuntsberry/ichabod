import { startLoader } from './ichabod.js';

export * from './ichabod.js';

startLoader();

// Remove the `ichabod-cloak` class after initial discovery or after two seconds, whichever comes first. This ensures the
// screen doesn't flash blank when new components are added dynamically.
Promise.race([
  new Promise(resolve => document.addEventListener('ichabod-discovery-complete', resolve)),
  new Promise(resolve => setTimeout(resolve, 2000))
]).then(() => {
  document.querySelectorAll('.ichabod-cloak').forEach(el => el.classList.remove('ichabod-cloak'));
});
