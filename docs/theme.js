// Stored choices apply before the first paint. data-script hides what only the scripts can open.
document.documentElement.dataset.script = '';
try {
  const { dataset } = document.documentElement;
  const theme = localStorage.getItem('theme');
  if (theme === 'light' || theme === 'dark') dataset.theme = theme;
  const motion = localStorage.getItem('motion');
  if (motion === 'on' || motion === 'off') dataset.motion = motion;
} catch { /* Storage is blocked: the system settings decide. */ }
