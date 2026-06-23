<script setup lang="ts" generic="T extends string | number">
import { computed, ref } from 'vue'
import { onClickOutside } from '@/composables/useClickOutside'

export interface SelectOption<V extends string | number = string | number> {
  label: string
  value: V
  flagUrl?: string
}

const props = withDefaults(
  defineProps<{
    options: SelectOption<T>[]
    placeholder?: string
    disabled?: boolean
  }>(),
  {
    placeholder: 'Select an option',
    disabled: false,
  },
)

const model = defineModel<T | null>({ default: null })

const open = ref(false)
const root = ref<HTMLElement | null>(null)

const selected = computed(() => props.options.find((o) => o.value === model.value) ?? null)

function toggle() {
  if (props.disabled) return
  open.value = !open.value
}

function select(option: SelectOption<T>) {
  model.value = option.value
  open.value = false
}

onClickOutside(root, () => (open.value = false))
</script>

<template>
  <div ref="root" class="relative inline-block text-sm">
    <button
      type="button"
      :disabled="disabled"
      :aria-expanded="open"
      aria-haspopup="listbox"
      class="flex w-full items-center justify-between gap-2 bg-white p-4 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm text-left disabled:opacity-50 disabled:cursor-not-allowed"
      @click="toggle"
    >
      <span class="flex items-center gap-2 truncate">
        <img
          v-if="selected?.flagUrl"
          :src="selected.flagUrl"
          :alt="selected.label"
          class="h-4 w-6 shrink-0 rounded-sm object-cover"
        />
        <span :class="{ 'text-gray-400': !selected }">
          {{ selected?.label ?? placeholder }}
        </span>
      </span>
      <svg
        class="h-4 w-4 shrink-0 text-gray-400 transition-transform"
        :class="{ 'rotate-180': open }"
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          fill-rule="evenodd"
          d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.17l3.71-3.94a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
          clip-rule="evenodd"
        />
      </svg>
    </button>

    <ul
      v-if="open"
      role="listbox"
      class="absolute z-10 mt-1 w-full max-h-60 overflow-auto bg-white border border-gray-200 rounded-md shadow-lg py-1 text-sm"
    >
      <li
        v-for="option in options"
        :key="option.value"
        role="option"
        :aria-selected="option.value === model"
        class="flex cursor-pointer items-center gap-2 px-4 py-2 hover:bg-blue-50"
        :class="{ 'bg-blue-50 font-medium': option.value === model }"
        @click="select(option)"
      >
        <img
          v-if="option.flagUrl"
          :src="option.flagUrl"
          :alt="option.label"
          class="h-4 w-6 shrink-0 rounded-sm object-cover"
        />
        <span class="truncate">{{ option.label }}</span>
      </li>
    </ul>
  </div>
</template>
