// Also serialized into <head> to set the palette before the first paint.
export function paint(options: readonly string[], choice?: string) {
  const root = document.documentElement
  try {
    if (choice) localStorage.setItem('aurabot.docs.theme', choice)
    else choice = localStorage.getItem('aurabot.docs.theme') || ''
  } catch {}
  const [color, preference] = (choice || '').split('/')
  const dark = preference === 'dark' || (preference !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches)
  root.dataset.accent = options.includes(color) ? color : options[0]
  root.dataset.mode = preference === 'light' || preference === 'dark' ? preference : 'system'
  root.dataset.scheme = dark ? 'default-dark' : 'default-light'
  root.classList.add('ab-root')
  root.classList.toggle('dark', dark)
  return dark
}
