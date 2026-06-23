<script setup lang="ts">
import SearchInput from '@/components/SearchInput.vue'
import SelectInput, { type SelectOption } from '@/components/SelectInput.vue'

defineProps<{
  sportOptions: SelectOption<string>[]
  countryOptions: SelectOption<string>[]
}>()

const search = defineModel<string>('search', { default: '' })
const sport = defineModel<string | null>('sport', { default: null })
const country = defineModel<string | null>('country', { default: null })
</script>
<template>
  <section class="flex space-x-6">
    <SearchInput v-model="search" />
    <SelectInput v-model="sport" :options="sportOptions" placeholder="Select a sport" />
    <SelectInput v-model="country" :options="countryOptions" placeholder="Select a country" />
  </section>
</template>
