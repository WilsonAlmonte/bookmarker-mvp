<script setup lang="ts">
import { useLeaguesStore } from '@/stores/leagues'
import { useCountriesStore } from '@/stores/countries'
import { useSportsStore } from '@/stores/sports'
import LeagueFilters from '@/components/LeagueFilters.vue'
import LeagueList from '@/components/LeagueList.vue'
import { type SelectOption } from '@/components/SelectInput.vue'
import { computed, onMounted, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'

const sportsStore = useSportsStore()
const countriesStore = useCountriesStore()
const leaguesStore = useLeaguesStore()

const { sports } = storeToRefs(sportsStore)
const { countries } = storeToRefs(countriesStore)
const { leagues, loading, errorMessage } = storeToRefs(leaguesStore)

const search = ref('')
const selectedSport = ref<string | null>(null)
const selectedCountry = ref<string | null>(null)

const sportOptions = computed<SelectOption<string>[]>(() =>
  sports.value.map((sport) => ({ label: sport.strSport, value: sport.strSport })),
)

const countryOptions = computed<SelectOption<string>[]>(() =>
  countries.value.map((country) => ({
    label: country.name,
    value: country.name,
    flagUrl: country.flagUrl,
  })),
)

const filteredLeagues = computed(() => {
  const term = search.value.trim().toLowerCase()
  if (!term) return leagues.value
  return leagues.value.filter((league) => league.strLeague.toLowerCase().includes(term))
})

watch([selectedSport, selectedCountry], fetchData)

async function fetchData() {
  if (!selectedSport.value || !selectedCountry.value) return
  await leaguesStore.fetchLeagues(selectedSport.value, selectedCountry.value)
}

async function initialFetch() {
  await Promise.all([countriesStore.fetchCountries(), sportsStore.fetchSports()])
  if (!sports.value.length || !countries.value.length) return
  selectedCountry.value = countries.value[0]?.name!
  selectedSport.value = sports.value[0]?.strSport!
  await fetchData()
}

onMounted(() => {
  initialFetch()
})
</script>
<template>
  <section class="h-dvh w-dvw bg-slate-200 p-15">
    <main class="h-full w-full bg-gray-50 rounded-2xl p-15">
      <div class="mb-8">
        <h1 class="text-3xl">Bookmarker</h1>
      </div>
      <LeagueFilters
        v-model:search="search"
        v-model:sport="selectedSport"
        v-model:country="selectedCountry"
        :sport-options="sportOptions"
        :country-options="countryOptions"
      />
      <LeagueList :leagues="filteredLeagues" :loading="loading" :error="errorMessage" />
    </main>
  </section>
</template>
