(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector('.theme-toggle');
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  let preference = null;
  try { preference = localStorage.getItem('titik-g-web-theme'); } catch {}
  const applyTheme = () => {
    const theme = preference === 'light' || preference === 'dark' ? preference : system.matches ? 'dark' : 'light';
    root.dataset.theme = theme;
    if (themeButton) {
      themeButton.querySelector('.theme-icon').textContent = theme === 'dark' ? '☀' : '☾';
      themeButton.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }
  };
  applyTheme();
  themeButton?.addEventListener('click', () => {
    preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('titik-g-web-theme', preference); } catch {}
    applyTheme();
  });
  system.addEventListener?.('change', applyTheme);
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#nav-links');
  const closeMenu = () => { nav?.classList.remove('open'); menu?.setAttribute('aria-expanded', 'false'); menu?.setAttribute('aria-label', 'Open menu'); };
  menu?.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  const form = document.querySelector('#clue-form');
  if (!form) return;
  const clues = [{word:'KAIBIGAN', clue:'Taong malapit sa iyong loob.'},{word:'BANIG',clue:'Hinabing sapin sa pagtulog.'},{word:'KASAL',clue:'Pag-iisang dibdib.'},{word:'BAYANI',clue:'Taong kinikilala sa katapangan at kabayanihan.'}];
  const input = document.querySelector('#answer'), boxes = document.querySelector('#letter-boxes'), feedback = document.querySelector('#feedback'), hint = document.querySelector('#hint');
  let index = 0, revealed = 0; const solved = new Set();
  function draw() {
    const word = clues[index].word, typed = input.value.toUpperCase().replace(/[^A-Z]/g,'');
    boxes.replaceChildren(...[...word].map((letter,i) => {
      const cell = document.createElement('span'); cell.className = 'letter-box' + (i < revealed ? ' hinted' : '');
      cell.textContent = i < revealed ? letter : typed[i] || ''; return cell;
    }));
  }
  function update() {
    document.querySelector('#clue-counter').textContent = 'Clue ' + (index+1) + ' of ' + clues.length;
    document.querySelector('#score').textContent = solved.size + ' solved';
    document.querySelector('#clue-text').textContent = clues[index].clue;
    input.value = ''; input.maxLength = clues[index].word.length; revealed = 0; feedback.textContent = ''; feedback.classList.remove('correct'); draw();
  }
  input.addEventListener('input', draw);
  hint.addEventListener('click', () => {
    const word = clues[index].word;
    revealed = Math.min(revealed + 1, word.length - 1);
    feedback.textContent = 'Starts with ' + word.slice(0, revealed) + '.';
    feedback.classList.remove('correct'); draw();
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const correct = input.value.trim().toUpperCase() === clues[index].word;
    if (correct) solved.add(index);
    feedback.textContent = correct ? 'Tama! Well done.' : 'Hindi pa. Try again!';
    feedback.classList.toggle('correct', correct);
    document.querySelector('#score').textContent = solved.size + ' solved';
  });
  document.querySelector('#new-clue').addEventListener('click', () => { index = (index + 1) % clues.length; update(); input.focus(); });
  update();
})();
