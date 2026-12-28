// Run manually with the framework checkout next to this repo. CI builds the checked-in snapshot.
import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

const repo = process.env.AURABOT_REPO || '../dsh-aurabot-qq-v2'
const output = 'docs/.vitepress/theme/webui'
const git = (...args) => execFileSync('git', ['-C', repo, ...args], { encoding: 'utf8' }).trimEnd()
const ref = process.argv[2] || readFileSync(join(output, 'REVISION'), 'utf8').trim()
const revision = git('rev-parse', '--verify', '--end-of-options', ref + '^{commit}').trim()
const read = path => git('show', revision + ':' + path).replaceAll('\r\n', '\n')
function part(path, start, end) {
  const text = read(path)
  const a = text.indexOf(start)
  const b = text.indexOf(end, a + 1)
  if (a < 0 || b < 0) throw Error('请核对样式边界 ' + path)
  return text.slice(a, b).trimEnd()
}

const files = new Map([['REVISION', revision], ['LICENSE', read('LICENSE')]])
for (const path of ['core/ui/BrandMark.tsx', 'core/ui/brand-motion.ts', 'core/ui/CanvasArtwork.tsx',
  'core/ui/artwork-motion.ts', 'core/ui/pointer-light.ts', 'react-bits/SpotlightCard.ts', 'react-bits/LICENSE.md']) {
  const source = read('client/' + path)
    .replace("from './react.ts'", "from 'preact/compat'")
    .replace(/import type \{ navigationBrand [^\n]+\n\ntype Brand = ReturnType<typeof navigationBrand>/,
      "type Brand = { icon: string | { d: string; fill: string }[]; dark: boolean }")
    .replace('if (!root || !box.animate)', "if (!root || !box.animate || matchMedia('(prefers-reduced-motion: reduce)').matches)")
    .replace('if (!old || old.isEqualNode(svg))', "if (!old || old.isEqualNode(svg) || matchMedia('(prefers-reduced-motion: reduce)').matches)")
  files.set(path, source)
}
files.set('presets.ts', 'export ' + part('client/tabs/appearance/Panel.tsx', 'const presets =', 'function PalettePreview') + ' as const')
files.set('canvas.css', [
  part('src/core/config/appearance.css', '[data-scheme] {', '.ab-root[data-scheme] {'),
  part('client/core/ui/canvas-theme.css', '.ab-root[data-scheme]', '.ab-root .window-light {'),
  part('client/core/ui/brand-mark.css', '.ab-root .ab-brand-mark {', '.ab-root[data-scheme][data-theme-mark]'),
  part('client/core/ui/canvas-reveal.css', 'html[data-ab-palette]', '.ab-root[data-scheme] .ab-content'),
  part('client/core/ui/visuals.css', '.ab-root > .ab-pointer-layer', '.ab-root .ab-feedback {'),
  part('client/tabs/appearance/panel.css', '.ab-root .window-mini {', '.ab-root .canvas-effects.window-card'),
].join('\n\n'))
// Pages-specific adaptations must survive a refresh of the vendored components.
files.set("core/ui/CanvasArtwork.tsx", files.get("core/ui/CanvasArtwork.tsx")
  .replace("if (++index % cycle === 0) reverse = !reverse", "if (++index % cycle === 0) reverse = Math.random() < .5")
  .replace("    const idle = artworkIdle", "    const visibility = () => {\n      if (document.hidden) motion?.pause()\n      else motion?.play()\n    }\n    document.addEventListener('visibilitychange', visibility)\n    const idle = artworkIdle")
  .replace("      idle.dispose()", "      document.removeEventListener('visibilitychange', visibility)\n      idle.dispose()")
  .replace("  const ref = React.useRef(null)\n  React.useEffect(() => {", "  const ref = React.useRef(null)\n  const [quiet, setQuiet] = React.useState(false)\n  React.useEffect(() => {\n    const preference = matchMedia('(prefers-reduced-motion: reduce)')\n    const sync = () => setQuiet(preference.matches)\n    sync()\n    preference.addEventListener('change', sync)\n    return () => preference.removeEventListener('change', sync)\n  }, [])\n  React.useEffect(() => {")
  .replace("if (!root || !box.animate || matchMedia", "if (quiet || !root || !box.animate || matchMedia")
  .replace("  }, [accent, dark])", "  }, [accent, dark, quiet])")
)
for (const [file, content] of files) {
  const target = join(output, file)
  mkdirSync(dirname(target), { recursive: true })
  writeFileSync(target, content.trimEnd() + '\n')
}
console.log('AuraBot WebUI', revision)
