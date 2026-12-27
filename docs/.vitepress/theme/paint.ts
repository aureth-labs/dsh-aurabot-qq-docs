// Also serialized into <head> to set the palette before the first paint.
export function paint(options: readonly string[], choice?: string) {
  const root = document.documentElement
  try {
    if (choice) localStorage.setItem('aurabot.docs.theme', choice)
    else choice = localStorage.getItem('aurabot.docs.theme') || ''
  } catch {}
  const [color, preference] = (choice || '').split('/')
  const mode = preference === 'light' || preference === 'system' ? preference : 'dark'
  const dark = mode === 'dark' || (mode === 'system' && matchMedia('(prefers-color-scheme: dark)').matches)
  root.dataset.accent = options.includes(color) ? color : options[0]
  root.dataset.mode = mode
  root.dataset.scheme = dark ? 'default-dark' : 'default-light'
  root.classList.add('ab-root')
  root.classList.toggle('dark', dark)
  return dark
}
