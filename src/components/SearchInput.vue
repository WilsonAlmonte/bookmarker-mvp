<script setup lang="ts">
import { ref, watch } from 'vue'

const props = withDefaults(
  defineProps<{
    debounce?: number
    placeholder?: string
  }>(),
  {
    debounce: 300,
    placeholder: 'Search...',
  },
)

const model = defineModel<string>({ default: '' })

const emit = defineEmits<{
  search: [value: string]
}>()

const local = ref(model.value)
let timer: ReturnType<typeof setTimeout> | undefined

watch(model, (value) => {
  if (value !== local.value) local.value = value
})

function onInput(event: Event) {
  local.value = (event.target as HTMLInputElement).value
  clearTimeout(timer)

  if (props.debounce <= 0) {
    commit()
    return
  }
  timer = setTimeout(commit, props.debounce)
}

function commit() {
  model.value = local.value
  emit('search', local.value)
}
</script>

<template>
  <input
    :value="local"
    type="search"
    :placeholder="placeholder"
    class="w-xl rounded-md border border-gray-300 p-4 text-sm shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
    @input="onInput"
  />
</template>
