{
  const themes = {
    twinkle: ['Twinkle', 'Goodnight, inbox'], sakura: ['Sakura', 'Blossom on the breeze'], synthwave: ['Synthwave', 'It is always 1985'],
    kittens: ['Nine Kittens', 'They walked over the keyboard'], aurora: ['Aurora', 'Green light over the snow'], arabesque: ['Arabesque', 'Eight-pointed stars, endless'],
  };
  const band = document.getElementById('themes'), shot = document.getElementById('themeShot'), caption = document.getElementById('caption');
  const buttons = [...document.querySelectorAll('[data-pick]')];
  for (const b of buttons) b.addEventListener('click', () => {
    const id = b.dataset.pick;
    band.dataset.theme = id;
    shot.src = `img/${id}.webp`;
    shot.alt = `Layla in the ${themes[id][0]} theme`;
    caption.firstChild.textContent = themes[id][0];
    caption.lastChild.textContent = themes[id][1];
    for (const o of buttons) o.setAttribute('aria-pressed', o === b);
  });
  // The stamp's perforation.
  const dots = document.getElementById('dots');
  for (let i = 25; i < 300; i += 50) for (const [x, y] of [[i, 0], [i, 300], [0, i], [300, i]]) {
    const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    for (const [k, v] of Object.entries({ cx: x, cy: y, r: 11.5 })) c.setAttribute(k, v);
    dots.append(c);
  }
}
