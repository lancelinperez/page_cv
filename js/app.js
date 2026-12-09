/* =========================================================================
   CV interactif de Lancelin PEREZ — la plage
   - Chaque objet de la plage est un lien vers une section du CV.
   - Avec JavaScript, la section s'ouvre dans une fenêtre modale animée.
   - Sans JavaScript, le CV s'affiche simplement sous la plage.
   Le contenu du CV se modifie directement dans index.html.
   ========================================================================= */
const root = document.documentElement;
root.classList.add('js');

const panels   = [...document.querySelectorAll('.panel')];
const ids      = panels.map(p => p.id);
const objects  = [...document.querySelectorAll('.obj')];
const backdrop = document.getElementById('backdrop');
const btnAll   = document.getElementById('btnAll');
const found    = document.getElementById('found');
const outside  = [document.querySelector('.beach'), document.querySelector('.site-footer'), btnAll];

let current = null;   // fenêtre ouverte
let opener  = null;   // élément à refocaliser à la fermeture

const objectFor = id => objects.find(o => o.dataset.panel === id);
const isShowAll = () => root.classList.contains('show-all');

/* ---------- Préparation de chaque fenêtre ---------- */
panels.forEach((panel, i) => {
  const inner = panel.querySelector('.panel-inner');
  const obj = objectFor(panel.id);

  // Icône : copie de l'illustration de l'objet (sans les id en double)
  const icon = document.createElement('div');
  icon.className = 'modal-icon';
  icon.setAttribute('aria-hidden', 'true');
  const art = obj.querySelector('svg').cloneNode(true);
  art.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
  art.style.removeProperty('transform');
  icon.append(art);
  inner.prepend(icon);

  // Bouton Fermer
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'panel-close';
  close.setAttribute('aria-label', 'Fermer et revenir à la plage');
  close.innerHTML = '<span aria-hidden="true">×</span>';
  close.addEventListener('click', closePanel);
  panel.prepend(close);

  // Boutons Précédent / Suivant
  const prev = panels[(i - 1 + panels.length) % panels.length];
  const next = panels[(i + 1) % panels.length];
  const name = p => objectFor(p.id).querySelector('.obj-name').textContent.replace(/^(La |Le |Les |L')/, '');
  const nav = document.createElement('div');
  nav.className = 'panel-nav';
  nav.innerHTML =
    `<button type="button" data-go="${prev.id}">← ${name(prev)}</button>` +
    `<button type="button" data-go="${next.id}">${name(next)} →</button>`;
  nav.addEventListener('click', e => {
    const b = e.target.closest('[data-go]');
    if (b) openPanel(b.dataset.go, opener);
  });
  inner.append(nav);
});

/* ---------- Ouverture / fermeture ---------- */
function setOutsideInert(on) {
  outside.forEach(el => { el.inert = on; });
  panels.forEach(p => { if (p !== current) p.inert = on; });
}

function markVisited(id) {
  objectFor(id)?.classList.add('visited');
  found.textContent = document.querySelectorAll('.obj.visited').length;
}

function openPanel(id, trigger) {
  const panel = document.getElementById(id);
  if (!panel) return;
  if (isShowAll()) { panel.scrollIntoView(); return; }
  if (current && current !== panel) {
    current.classList.remove('open');
    current.removeAttribute('role');
    current.removeAttribute('aria-modal');
  }
  current = panel;
  if (trigger) opener = trigger;
  panel.inert = false;
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-modal', 'true');
  panel.querySelector('.panel-inner').scrollTop = 0;
  // relance l'animation d'ouverture
  panel.classList.remove('open');
  void panel.offsetWidth;
  panel.classList.add('open');
  backdrop.hidden = false;
  document.body.classList.add('locked');
  setOutsideInert(true);
  markVisited(id);
  history.replaceState(null, '', '#' + id);
  setTimeout(() => panel.querySelector('h2').focus({ preventScroll: true }), 60);
}

function closePanel() {
  if (!current) return;
  current.classList.remove('open');
  current.removeAttribute('role');
  current.removeAttribute('aria-modal');
  const closedId = current.id;
  current = null;
  backdrop.hidden = true;
  document.body.classList.remove('locked');
  setOutsideInert(false);
  history.replaceState(null, '', '#plage');
  (opener || objectFor(closedId))?.focus({ preventScroll: true });
}

/* ---------- Événements ---------- */
// Clic sur un objet de la plage
objects.forEach(obj => obj.addEventListener('click', e => {
  if (isShowAll()) return;          // simple lien d'ancre en mode document
  e.preventDefault();
  openPanel(obj.dataset.panel, obj);
}));

// Autres liens internes (lien d'évitement, pied de page)
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || a.classList.contains('obj')) return;
  const id = a.getAttribute('href').slice(1);
  if (ids.includes(id) && !isShowAll()) { e.preventDefault(); openPanel(id, a); }
  else if (id === 'plage' && current) { e.preventDefault(); closePanel(); }
});

backdrop.addEventListener('click', closePanel);

// Clavier : Échap ferme, Tab reste dans la fenêtre, flèches = objet suivant/précédent
document.addEventListener('keydown', e => {
  if (!current) return;
  if (e.key === 'Escape') { closePanel(); return; }
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    const i = ids.indexOf(current.id);
    const step = e.key === 'ArrowRight' ? 1 : -1;
    openPanel(ids[(i + step + ids.length) % ids.length]);
    return;
  }
  if (e.key === 'Tab') {
    const f = [...current.querySelectorAll('a[href], button')];
    const first = f[0], last = f[f.length - 1];
    const h2 = current.querySelector('h2');
    if (e.shiftKey && (document.activeElement === first || document.activeElement === h2)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

// « Voir tout le CV » / « Revenir à la plage »
btnAll.hidden = false;
btnAll.addEventListener('click', () => {
  closePanel();
  const on = root.classList.toggle('show-all');
  btnAll.setAttribute('aria-pressed', String(on));
  btnAll.textContent = on ? 'Revenir à la plage' : 'Voir tout le CV';
  if (on) { ids.forEach(markVisited); document.getElementById('apropos').scrollIntoView(); }
  else document.getElementById('plage').scrollIntoView();
});

// Ouverture directe depuis l'adresse (ex. …/#competences)
const start = location.hash.slice(1);
if (ids.includes(start)) openPanel(start, objectFor(start));

document.getElementById('annee').textContent = new Date().getFullYear();
