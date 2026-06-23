import { onBeforeUnmount, onMounted, type Ref } from 'vue'

export function onClickOutside(
  target: Ref<HTMLElement | null>,
  handler: (event: PointerEvent) => void,
) {
  function listener(event: PointerEvent) {
    const el = target.value
    if (!el || el.contains(event.target as Node)) return
    handler(event)
  }

  onMounted(() => document.addEventListener('pointerdown', listener))
  onBeforeUnmount(() => document.removeEventListener('pointerdown', listener))
}
