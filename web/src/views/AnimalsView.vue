<script setup>
import { onMounted, ref } from 'vue'
import AnimalCard from '@/components/AnimalCard.vue'
import { getAnimals } from '@/services/api'

const animals = ref([])
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    animals.value = await getAnimals()
  } catch (requestError) {
    error.value = requestError.message
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <h1 class="text-h4 mb-6">Animale</h1>

  <v-progress-linear v-if="loading" indeterminate />
  <v-alert v-else-if="error" type="error">{{ error }}</v-alert>
  <p v-else-if="animals.length === 0">Nu sunt animale adăugate încă.</p>

  <v-row v-else>
    <v-col v-for="animal in animals" :key="animal.id" cols="12" sm="6" md="4">
      <AnimalCard :animal="animal" />
    </v-col>
  </v-row>
</template>
