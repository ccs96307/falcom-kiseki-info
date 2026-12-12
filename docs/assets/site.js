function revealArc() {
  const target = document.getElementById(location.hash.slice(1));
  if (target instanceof HTMLDetailsElement) target.open = true;
}

window.addEventListener('hashchange', revealArc);
revealArc();

document.querySelector('[data-open-arc]')?.addEventListener('click', () => {
  document.getElementById('liberl').open = true;
});

document.querySelectorAll('.languages a').forEach(link => {
  link.addEventListener('click', () => {
    link.search = location.search;
    link.hash = location.hash;
  });
});
