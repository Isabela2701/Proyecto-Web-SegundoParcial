const storiesToggle = document.querySelector('#stories-toggle');
const extraStories = [...document.querySelectorAll('.story-card-extra')];
const storiesStatus = document.querySelector('#stories-status');

storiesToggle?.addEventListener('click', () => {
  const expanded = storiesToggle.getAttribute('aria-expanded') !== 'true';
  storiesToggle.setAttribute('aria-expanded', String(expanded));
  extraStories.forEach((story) => { story.hidden = !expanded; });
  storiesToggle.textContent = expanded ? 'Mostrar menos historias' : 'Ver más historias';
  if (storiesStatus) {
    storiesStatus.textContent = expanded ? 'Se muestran ocho historias Alumni.' : 'Se muestran cuatro historias Alumni.';
  }
});
