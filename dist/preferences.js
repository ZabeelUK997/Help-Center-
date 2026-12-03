(() => {
  const root = document.documentElement;
  const systemTheme = matchMedia('(prefers-color-scheme: dark)');
  const settings = [
    { id: 'language', key: 'oqool-language', attribute: 'data-language', label: 'Language', values: ['en-GB', 'en-US'] },
    { id: 'text-size', key: 'oqool-text-size', attribute: 'data-size', label: 'Text size', values: ['system', 'larger'] },
    { id: 'theme', key: 'oqool-theme', attribute: 'data-theme-choice', label: 'Appearance', values: ['system', 'light', 'dark'] }
  ];
  for (const setting of settings) {
    let stored;
    try { stored = localStorage.getItem(setting.key); } catch {}
    setting.value = setting.values.includes(stored) ? stored : setting.values[0];
  }
  function applySettings() {
    const [language, size, theme] = settings;
    root.lang = language.value;
    root.dataset.textSize = size.value;
    root.dataset.theme = theme.value === 'system' ? (systemTheme.matches ? 'dark' : 'light') : theme.value;
  }
  applySettings();

  document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('header');
    const triggers = [...header.querySelectorAll('[aria-controls]')].filter(button => !button.classList.contains('mobile-menu'));
    let active;
    const panel = button => document.getElementById(button.getAttribute('aria-controls'));
    function close(restoreFocus = false) {
      if (!active) return;
      panel(active).hidden = true;
      active.setAttribute('aria-expanded', 'false');
      if (restoreFocus) active.focus();
      active = undefined;
    }
    function toggle(button) {
      const opening = active !== button;
      close();
      if (!opening) return;
      active = button;
      button.setAttribute('aria-expanded', 'true');
      const menu = panel(button);
      menu.hidden = false;
      (menu.querySelector('[aria-checked="true"]') || menu.querySelector('a,button')).focus();
    }
    function updateButtons() {
      for (const setting of settings) {
        const button = document.getElementById(setting.id);
        for (const option of panel(button).querySelectorAll('button')) {
          const selected = option.getAttribute(setting.attribute) === setting.value;
          option.setAttribute('aria-checked', String(selected));
          if (selected) {
            const label = option.textContent.replace('✓', '').trim();
            button.setAttribute('aria-label', setting.label + ': ' + label);
            button.title = setting.label + ': ' + label;
          }
        }
      }
      document.getElementById('theme').innerHTML = icon(root.dataset.theme === 'dark' ? 'moon' : 'sun');
    }
    updateButtons();
    systemTheme.addEventListener('change', () => { applySettings(); updateButtons(); });
    for (const button of triggers) {
      button.addEventListener('click', () => toggle(button));
      button.addEventListener('keydown', event => {
        if (event.key === 'ArrowDown') { event.preventDefault(); toggle(button); }
      });
    }
    for (const setting of settings) {
      const button = document.getElementById(setting.id);
      panel(button).addEventListener('click', event => {
        const option = event.target.closest('button');
        if (!option) return;
        const previous = setting.value;
        setting.value = option.getAttribute(setting.attribute);
        try { localStorage.setItem(setting.key, setting.value); } catch {}
        applySettings();
        updateButtons();
        close(true);
        if (setting.id === 'language' && setting.value !== previous) location.reload();
      });
    }
    document.addEventListener('keydown', event => {
      if (!active) return;
      if (event.key === 'Escape') { event.preventDefault(); close(true); return; }
      if (!['ArrowDown','ArrowUp','Home','End'].includes(event.key)) return;
      const items = [...panel(active).querySelectorAll('button,a')];
      const current = items.indexOf(document.activeElement);
      let next = current + (event.key === 'ArrowUp' ? -1 : 1);
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = items.length - 1;
      event.preventDefault();
      items[(next + items.length) % items.length].focus();
    });
    function outside(event) {
      if (active && !active.contains(event.target) && !panel(active).contains(event.target)) close();
    }
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
  });
})();
