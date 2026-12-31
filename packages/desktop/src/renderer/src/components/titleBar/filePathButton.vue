<template>
  <button
    type="button"
    class="file-path-action"
    :title="hint + '\n' + pathname"
    :aria-label="hint + ' ' + pathname"
    @mousedown.prevent
    @click.stop="copyFullPath"
    @contextmenu.prevent.stop="reveal"
  >
    <slot />
    <teleport to="body">
      <span
        class="file-path-feedback"
        role="status"
      >{{ feedback }}</span>
    </teleport>
  </button>
</template>

<script setup lang="ts">
import { computed, ref, onBeforeUnmount, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{ pathname: string }>()
const { locale } = useI18n()
const chinese = computed(() => locale.value.startsWith('zh'))
const hint = computed(() => chinese.value
  ? '单击复制完整路径 · 右键在资源管理器中定位'
  : 'Click to copy the full path · Right-click to show in Explorer')
const feedback = ref('')
let timer: ReturnType<typeof setTimeout> | undefined
let generation = 0

function reset() {
  generation++
  clearTimeout(timer)
  feedback.value = ''
}

watch(() => props.pathname, reset, { flush: 'sync' })
onBeforeUnmount(reset)

async function copyFullPath() {
  reset()
  if (!props.pathname) return
  const request = generation
  const ok = await window.electron.clipboard.writeText(props.pathname).catch(() => false)
  // Clipboard IPC may finish after a tab switch or a second click.
  if (request !== generation) return
  feedback.value = ok
    ? (chinese.value ? '已复制完整路径' : 'Full path copied')
    : (chinese.value ? '复制失败，请重试' : 'Could not copy the path')
  timer = setTimeout(reset, 1400)
}

function reveal() {
  reset()
  if (props.pathname) window.electron.shell.showItemInFolder(props.pathname)
}
</script>

<style scoped>
.file-path-action {
  -webkit-app-region: no-drag;
  display: block;
  appearance: none;
  background: transparent;
  color: inherit;
  font: inherit;
  border: 0;
  border-radius: 4px;
  margin: 0;
  padding: 0 4px;
  cursor: pointer;
}
.file-path-action:hover,
.file-path-action:focus-visible {
  background: var(--themeColor10);
  color: var(--sideBarTitleColor);
}
.file-path-action:focus-visible {
  outline: 2px solid var(--sideBarTitleColor);
  outline-offset: -2px;
}
.file-path-feedback:not(:empty) {
  position: fixed;
  top: calc(var(--titleBarHeight) + 6px);
  left: 50%;
  transform: translateX(-50%);
  z-index: 4001;
  pointer-events: none;
  background: var(--floatBgColor, var(--editorBgColor));
  color: var(--editorColor);
  border: 1px solid var(--floatBorderColor, var(--editorColor10));
  box-shadow: var(--floatShadow);
  border-radius: 6px;
  padding: 5px 11px;
  font-size: 13px;
  line-height: 1.5;
}
</style>
