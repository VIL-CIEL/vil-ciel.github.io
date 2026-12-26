/* =====================================================================
   Gestionnaire de fenêtres, barre des tâches, menu, notifications, terminal.
   ===================================================================== */
'use strict';

(function (FV) {
  const { $, $$, el } = FV;
  let zTop = 20;
  let cascade = 0;

  const winOf = (app) => document.getElementById('w-' + app);
  const opener = new WeakMap(); // élément qui avait le focus à l'ouverture
  const taskOf = (win) => $(`.task[data-app="${win.dataset.app}"]`);
  const isOpen = (win) => win.classList.contains('is-open');
  const closing = new WeakMap(); // fenêtre en cours de fermeture → fin de l'animation
  // une fenêtre qui se ferme ne compte plus (Échap en rafale vise la suivante)
  const visibleWindows = () =>
    $$('.win.is-open:not(.is-min):not(.is-glitch-out)').sort((a, b) => Number(b.style.zIndex) - Number(a.style.zIndex));

  /* ---------- images des projets : agrandies au clic ---------- */
  function buildZoom() {
    const images = $$('.gallery img');
    if (!images.length || !window.HTMLDialogElement) return;
    const dialog = el('dialog', 'zoom');
    const figure = el('figure', 'zoom__figure');
    const picture = el('img', 'zoom__img');
    const caption = el('figcaption', 'zoom__caption');
    const button = el('button', 'zoom__close', 'X');
    button.type = 'button';
    button.setAttribute('aria-label', 'Fermer l\'image');
    figure.append(picture, caption);
    dialog.append(button, figure);
    dialog.addEventListener('click', () => dialog.close());
    document.body.append(dialog);

    images.forEach((img) => {
      const trigger = el('button', 'gallery__zoom');
      trigger.type = 'button';
      trigger.setAttribute('aria-label', 'Agrandir l\'image : ' + img.alt);
      img.replaceWith(trigger);
      trigger.append(img);
      trigger.addEventListener('click', () => {
        picture.src = img.src;
        picture.alt = img.alt;
        caption.textContent = trigger.parentElement.querySelector('figcaption')?.textContent || img.alt;
        dialog.setAttribute('aria-label', img.alt);
        dialog.showModal();
      });
    });
  }

  /* ---------- construction : barre de titre + barre d'état ---------- */
  function build(win) {
    const app = win.dataset.app;
    const bar = el('div', 'win__bar');
    const back = el('button', 'win__back', '← Plan');
    back.type = 'button';
    back.dataset.act = 'close';
    const btns = el('div', 'win__btns');
    const minBtn = el('button', null, '_');
    minBtn.type = 'button';
    minBtn.dataset.act = 'min';
    minBtn.setAttribute('aria-label', 'Réduire');
    const closeBtn = el('button', null, 'X');
    closeBtn.type = 'button';
    closeBtn.dataset.act = 'close';
    closeBtn.setAttribute('aria-label', 'Fermer');
    btns.append(minBtn, closeBtn);
    bar.append(back, FV.iconCanvas(app), el('span', 'win__title', win.dataset.title), el('span', 'win__path', win.dataset.path), btns);
    win.prepend(bar);

    const status = el('div', 'win__status');
    status.append(el('span', null, 'PID 0x' + (app.length * 4099 + app.charCodeAt(0) * 17).toString(16).toUpperCase()));
    if (win.querySelector('canvas[data-scene]')) {
      const fps = el('span', null, '— I/S');
      fps.dataset.fps = '';
      status.append(fps);
    }
    status.append(el('span', 'win__run', 'En cours'));
    win.append(status);

    win.setAttribute('role', 'dialog');
    win.addEventListener('pointerdown', () => focus(win));
    bar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-act]');
      if (!btn) return;
      if (btn.dataset.act === 'min') minimize(win);
      else close(win);
    });
    draggable(win, bar);
  }

  function draggable(win, handle) {
    let start = null;
    handle.addEventListener('pointerdown', (e) => {
      if (FV.isMobile() || e.target.closest('button')) return;
      start = { x: e.clientX, y: e.clientY, left: win.offsetLeft, top: win.offsetTop };
      handle.setPointerCapture(e.pointerId);
    });
    handle.addEventListener('pointermove', (e) => {
      if (!start) return;
      const desk = $('#desk');
      const left = Math.max(-win.offsetWidth + 120, Math.min(desk.clientWidth - 120, start.left + e.clientX - start.x));
      const top = Math.max(0, Math.min(desk.clientHeight - 36, start.top + e.clientY - start.y));
      win.style.left = left + 'px';
      win.style.top = top + 'px';
    });
    const stop = () => {
      start = null;
    };
    handle.addEventListener('pointerup', stop);
    handle.addEventListener('pointercancel', stop);
  }

  /* ---------- actions ---------- */
  function focus(win) {
    $$('.win.is-active').forEach((w) => w !== win && w.classList.remove('is-active'));
    win.classList.add('is-active');
    win.style.zIndex = String(++zTop);
    $$('.task').forEach((t) => t.classList.toggle('is-active', t.dataset.app === win.dataset.app));
  }

  function setHash(app) {
    const url = window.location.pathname + window.location.search + (app ? '#' + app : '');
    window.history.replaceState(null, '', url);
  }

  function open(app, { fromHash = false } = {}) {
    const win = winOf(app);
    if (!win) return;
    closeStart();
    // rouverte pendant son animation de fermeture : on termine la fermeture d'abord
    if (closing.has(win)) {
      clearTimeout(closing.get(win).timer);
      closing.get(win).done();
    }
    if (isOpen(win)) {
      restore(win);
      return;
    }
    const from = document.activeElement;
    if (from && from !== document.body && !win.contains(from)) opener.set(win, from);
    win.classList.add('is-open');
    // comme un vrai logiciel : chaque ouverture repart du haut
    const body = win.querySelector('.win__body');
    if (body) body.scrollTop = 0;
    if (!FV.isMobile()) place(win);
    if (!FV.REDUCED) {
      win.classList.add('is-glitch-in');
      setTimeout(() => win.classList.remove('is-glitch-in'), 320);
    }
    addTask(win);
    focus(win);
    if (!fromHash && win.dataset.share !== 'no') setHash(app);
    win.querySelector('.win__btns [data-act="close"]').focus({ preventScroll: true });
    FV.onWindowChange?.();
  }

  function place(win) {
    const desk = $('#desk');
    const width = win.offsetWidth;
    let left = Math.max(16, Math.min(desk.clientWidth - width - 16, (desk.clientWidth - width) / 2 - 60 + (cascade % 5) * 34));
    // l'accueil laisse voir l'encadré Profil, même sur un écran étroit
    if (win.dataset.app === 'lisezmoi') left = Math.max(16, Math.min(left, $('.widget').offsetLeft - width - 16));
    const top = Math.max(14, Math.min(40, 22 + (cascade % 5) * 26));
    win.style.left = left + 'px';
    win.style.top = top + 'px';
    cascade++;
  }

  // le navigateur a changé de taille : une fenêtre ouverte doit rester dans l'écran
  function refit(win) {
    if (!isOpen(win) || win.classList.contains('is-min')) return;
    if (FV.isMobile()) {
      // plein écran géré par le CSS, qu'une position en ligne contredirait
      win.style.left = '';
      win.style.top = '';
      return;
    }
    if (!win.style.left) {
      place(win);
      return;
    }
    const desk = $('#desk');
    const maxLeft = Math.max(16, desk.clientWidth - win.offsetWidth - 16);
    const maxTop = Math.max(14, desk.clientHeight - win.offsetHeight - 14);
    win.style.left = Math.min(parseFloat(win.style.left), maxLeft) + 'px';
    win.style.top = Math.min(parseFloat(win.style.top), maxTop) + 'px';
  }

  function close(win) {
    if (!isOpen(win) || closing.has(win)) return;
    const done = () => {
      closing.delete(win);
      win.classList.remove('is-open', 'is-glitch-out', 'is-active', 'is-min');
      FV.onWindowChange?.();
    };
    taskOf(win)?.remove();
    if (window.location.hash === '#' + win.dataset.app) setHash('');
    const animated = !(FV.REDUCED || FV.isMobile());
    if (!animated) done();
    else {
      win.classList.add('is-glitch-out');
      closing.set(win, { done, timer: setTimeout(done, 230) });
    }
    // la fenêtre suivante reprend le focus : Échap en rafale ferme tout
    const next = visibleWindows().find((w) => w !== win);
    if (next) {
      focus(next);
      next.querySelector('.win__btns [data-act="close"]').focus({ preventScroll: true });
    }
    // l'animation de sortie reste visible au premier plan, au-dessus de la suivante
    if (animated) win.style.zIndex = String(++zTop);
    if (!next) {
      // plus de fenêtre : le focus revient là où il était (icône, bouton, lien…)
      const back = opener.get(win);
      if (back?.isConnected && back.offsetParent !== null) back.focus({ preventScroll: true });
    }
    opener.delete(win);
  }

  function minimize(win) {
    win.classList.add('is-min');
    win.classList.remove('is-active');
    const task = taskOf(win);
    task?.classList.add('is-min');
    task?.classList.remove('is-active');
    if (win.contains(document.activeElement)) task?.focus({ preventScroll: true });
    FV.onWindowChange?.();
  }

  function restore(win) {
    win.classList.remove('is-min');
    taskOf(win)?.classList.remove('is-min');
    refit(win);
    focus(win);
    FV.onWindowChange?.();
  }

  function addTask(win) {
    if (taskOf(win)) return;
    const task = el('button', 'task');
    task.type = 'button';
    task.dataset.app = win.dataset.app;
    task.append(FV.iconCanvas(win.dataset.app), el('span', null, win.dataset.title));
    task.addEventListener('click', () => {
      if (win.classList.contains('is-min')) restore(win);
      else if (win.classList.contains('is-active')) minimize(win);
      else focus(win);
    });
    $('#tasks').append(task);
  }

  /* ---------- menu ---------- */
  function closeStart() {
    const menu = $('#start');
    if (!menu || menu.hidden) return false;
    menu.hidden = true;
    $('#start-btn').setAttribute('aria-expanded', 'false');
    return true;
  }

  // rubriques du menu ; le démarrage y compte ses programmes
  const SECTIONS = [
    ['Qui je suis', ['profil', 'parcours', 'cv', 'contact']],
    ['Projets', ['projets', 'dap', 'ihm', 'devis', 'tva', 'rsmp', 'unity', 'pygame', 'recherche', 'folio']],
    ['Bénévolat', ['serveur']],
    ['Système', ['lisezmoi', 'terminal']],
  ];

  function buildStart() {
    const list = $('#start-list');
    SECTIONS.forEach(([title, apps]) => {
      list.append(el('div', 'start__section', title));
      apps.forEach((app) => {
        const win = winOf(app);
        if (!win) return;
        const btn = el('button');
        btn.type = 'button';
        btn.dataset.open = app;
        btn.append(FV.iconCanvas(app), el('span', null, win.dataset.title));
        list.append(btn);
      });
    });
    $('#start-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      const menu = $('#start');
      menu.hidden = !menu.hidden;
      $('#start-btn').setAttribute('aria-expanded', String(!menu.hidden));
    });
    document.addEventListener('pointerdown', (e) => {
      if (!e.target.closest('#start, #start-btn')) closeStart();
    });
  }

  /* ---------- notifications ---------- */
  FV.toast = (title, message) => {
    $$('.toast').forEach((t) => t.remove());
    const toast = el('div', 'toast');
    toast.setAttribute('role', 'status');
    toast.append(el('b', null, title), el('p', null, message));
    document.body.append(toast);
    setTimeout(() => toast.remove(), 5500);
  };

  /* ---------- terminal (clin d'œil) ---------- */
  function buildTerminal() {
    const term = $('#term');
    if (!term) return;
    const out = $('#term-out');
    const input = $('#term-in');
    // un clic n'importe où dans la zone noire place le curseur dans la saisie
    term.addEventListener('click', () => {
      if (!window.getSelection()?.toString()) input.focus();
    });
    const apps = ['projets', 'dap', 'ihm', 'tva', 'devis', 'rsmp', 'unity', 'pygame', 'recherche', 'folio', 'serveur', 'profil', 'parcours', 'cv', 'contact', 'lisezmoi'];
    // noms acceptés en plus des identifiants : open undercore, open taleunder…
    const ALIAS = { readme: 'lisezmoi', 'readme.md': 'lisezmoi', undercore: 'unity', taleunder: 'pygame', stage: 'ihm', api: 'devis', radio: 'rsmp', portfolio: 'folio', benevolat: 'serveur', minecraft: 'serveur' };
    const PROJECTS = [
      ['dap', 'plugins Raspberry Pi pour PyMoDAQ (projet de fin de BTS)'],
      ['ihm', 'stage au CETHIL : application de pilotage d\'un banc d\'essai'],
      ['devis', 'API REST en TypeScript, Express et PostgreSQL'],
      ['tva', 'extension Firefox publiée chez Mozilla'],
      ['rsmp', 'radio réseau en Lua pour Minecraft'],
      ['unity', 'UnderCore, jeu Unity en C#'],
      ['pygame', 'TaleUnder, jeu Pygame en Python'],
      ['recherche', 'naïf contre Boyer-Moore-Horspool'],
      ['folio', 'ce site'],
    ];
    const openApp = (app) => {
      open(app);
      return 'ouverture de ' + winOf(app).dataset.title + '…';
    };
    const CMD = {
      help: () =>
        [
          'help          cette aide',
          'ls            liste des programmes',
          'projets       les projets en une ligne',
          'open <nom>    ouvre un programme (open dap, open undercore…)',
          'cv · contact  raccourcis',
          'whoami        qui je suis',
          'status        ce que je cherche',
          'neofetch      fiche système',
          'date          aujourd\'hui, aussi en Compte long maya',
          'about         HEKA : le nom et la version',
          'clear         efface l\'écran',
        ].join('\n'),
      ls: () => apps.map((a) => winOf(a)?.dataset.title).filter(Boolean).join('   '),
      projets: () => PROJECTS.map(([a, d]) => `${winOf(a).dataset.title.padEnd(15)} ${d}`).join('\n') + '\n→ open <nom> pour en ouvrir un',
      cv: () => openApp('cv'),
      contact: () => openApp('contact'),
      whoami: () => 'Fabien Villedieu — développeur logiciel, Lyon.',
      status: () => `statut : ${FV.profile.statut}\ndébut  : ${FV.profile.debut}\nzone   : ${FV.profile.zone}`,
      neofetch: () =>
        [
          '    /\\      fabien@heka',
          '   /  \\     -----------',
          '  /HEKA\\    OS       : HEKA (HTML · CSS · JS)',
          `  \\    /    Version  : ${FV.version.signature || 'inconnue'}`,
          '   \\  /     Hôte     : GitHub Pages',
          '    \\/      Shell    : heka-sh',
          `            Diplôme  : ${FV.profile.diplome}`,
          '            Langages : Python · C# · TypeScript · JS · Lua',
          `            Statut   : ${FV.profile.statut}`,
          `            Zone     : ${FV.profile.zone}`,
        ].join('\n'),
      date: () => {
        const today = FV.today();
        const full = new Date(today + 'T12:00:00Z').toLocaleDateString('fr-FR', { dateStyle: 'full', timeZone: 'UTC' });
        return `${full}\nCompte long : ${FV.longCount(today)}`;
      },
      about: () =>
        [
          'HEKA, le système de ce portfolio.',
          '',
          'Le nom : Heka est le dieu égyptien de la magie, la force qui rendait réelles les paroles du créateur. Le code fait pareil : on écrit, ça existe.',
          '',
          `La version : ${FV.version.signature || 'inconnue'}`,
          'D\'abord la date de mise à jour en Compte long maya, qui compte les jours depuis le 11 août 3114 av. J.-C., puis le numéro de version.',
        ].join('\n'),
      sudo: () => 'fabien n\'est pas dans le fichier sudoers. Cet incident sera signalé.',
      exit: () => {
        close(winOf('terminal'));
        return null;
      },
      clear: () => {
        out.textContent = '';
        return null;
      },
    };
    // historique des commandes (flèches haut / bas)
    const history = [];
    let cursor = 0;
    input.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
      e.preventDefault();
      cursor = Math.max(0, Math.min(history.length, cursor + (e.key === 'ArrowUp' ? -1 : 1)));
      input.value = history[cursor] || '';
    });
    $('#term-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const raw = input.value.trim();
      input.value = '';
      if (!raw) return;
      history.push(raw);
      cursor = history.length;
      const [cmd, arg0] = raw.toLowerCase().split(/\s+/);
      const arg = ALIAS[arg0] || arg0;
      let reply;
      if (cmd === 'open') reply = apps.includes(arg) ? openApp(arg) : `programme introuvable : ${arg0 || '?'} — tapez ls`;
      else if (Object.hasOwn(CMD, cmd)) reply = CMD[cmd]();
      else reply = `commande inconnue : ${cmd} — tapez help`;
      if (reply !== null) out.textContent += `heka> ${raw}\n${reply}\n`;
      term.scrollTop = term.scrollHeight;
    });
  }

  /* ---------- initialisation ---------- */
  FV.windows = {
    open,
    close,
    sections: SECTIONS,
    init() {
      $$('.win').forEach(build);
      buildStart();
      buildZoom();
      buildTerminal();
      document.addEventListener('click', (e) => {
        const trigger = e.target.closest('[data-open]');
        if (!trigger) return;
        e.preventDefault();
        open(trigger.dataset.open);
      });
      // Échap : ferme d'abord le menu, sinon la fenêtre du dessus (capture = toujours reçu)
      window.addEventListener(
        'keydown',
        (e) => {
          // image agrandie : le navigateur ferme lui-même la boîte de dialogue
          if ($('.zoom[open]')) return;
          if (e.key !== 'Escape' || document.documentElement.classList.contains('is-booting')) return;
          if (closeStart()) return;
          const top = visibleWindows()[0];
          if (top) {
            e.preventDefault();
            close(top);
          }
        },
        true
      );
      window.addEventListener('resize', () => $$('.win.is-open').forEach(refit));
      // bouton précédent / lien collé dans la barre d'adresse
      window.addEventListener('hashchange', () => {
        const app = window.location.hash.slice(1);
        if (winOf(app)) open(app, { fromHash: true });
      });
    },
  };
})(window.FV);
