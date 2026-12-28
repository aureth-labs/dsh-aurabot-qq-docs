import { reduced, timing } from './motion'

// Measure only at the endpoints. Reverse the same animation on early dismissal.
export function expand(panel: HTMLElement, from: DOMRect) {
  if (reduced()) return
  const box = panel.getBoundingClientRect()
  if (!box.width || !box.height) return
  const dx = from.left - box.left + (from.width - box.width) / 2
  const dy = from.top - box.top + (from.height - box.height) / 2
  const scale = Math.min(from.width / box.width, from.height / box.height)
  return panel.animate([
    { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + scale + ')', opacity: .28 },
    { transform: 'scale(1.008)', opacity: 1, offset: .78 },
    { transform: 'none', opacity: 1 },
  ], { duration: timing('dialog'), easing: 'cubic-bezier(.2,.8,.25,1)' })
}

export function retract(animation: Animation | undefined, done: () => void) {
  if (!animation || reduced()) return done()
  if (animation.playbackRate < 0) return
  animation.updatePlaybackRate(-1.55)
  animation.play()
  animation.onfinish = done
}

// VitePress teleports local search directly to body and removes it on
// dismissal. Only observe that boundary, never the changing result list.
export function observeSearch() {
  let active: HTMLElement | undefined
  let exit: HTMLElement | undefined
  let animation: Animation | undefined
  function clear() {
    animation?.cancel()
    exit?.remove()
    exit = active = undefined
    animation = undefined
  }
  const observer = new MutationObserver(records => {
    for (const record of records) {
      if (active && Array.from(record.removedNodes).includes(active)) {
        const outgoing = active
        active = undefined
        if (animation && !reduced()) {
          // Return focus immediately and let the inert surface finish its exit.
          exit = outgoing
          outgoing.inert = true
          outgoing.setAttribute('aria-hidden', 'true')
          document.body.append(outgoing)
          retract(animation, clear)
        } else clear()
      }
      for (const node of record.addedNodes) {
        if (!(node instanceof HTMLElement) || node.inert || !node.matches('.VPLocalSearchBox')) continue
        clear()
        const button = document.querySelector('.DocSearch-Button')
        const panel = node.querySelector<HTMLElement>('.shell')
        if (!button || !panel || !node.isConnected || reduced()) continue
        active = node
        animation = expand(panel, button.getBoundingClientRect())
      }
    }
  })
  observer.observe(document.body, { childList: true })
  return () => { observer.disconnect(); clear() }
}
