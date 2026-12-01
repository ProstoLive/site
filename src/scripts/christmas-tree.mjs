import { isChristmasSeason } from './christmas-season.mjs';

export function setupChristmasTree({ plant, tree, button, greeting, image, date, schedule = setTimeout }) {
  if (!isChristmasSeason(date)) return;
  image.addEventListener('load', () => {
    plant.hidden = true;
    tree.hidden = false;
  });
  image.src = '/christmas-tree.png';
  let timer;
  button.addEventListener('click', () => {
    clearTimeout(timer);
    tree.classList.add('is-lit');
    greeting.textContent = 'С наступающим Новым Годом!';
    timer = schedule(() => {
      tree.classList.remove('is-lit');
      timer = schedule(() => {
        greeting.textContent = '';
      }, 400);
    }, 5000);
  });
}
