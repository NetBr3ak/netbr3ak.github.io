// The reader's stored choices, applied before the first paint, so a saved theme never flashes and stopped motion never starts.
// No entry, or storage refused, means the system's own setting.
try {
  const { dataset } = document.documentElement;
  const theme = localStorage.getItem("theme");
  if (theme === "light" || theme === "dark") dataset.theme = theme;
  const motion = localStorage.getItem("motion");
  if (motion === "on" || motion === "off") dataset.motion = motion;
} catch {}
