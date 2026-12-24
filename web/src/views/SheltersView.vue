<script setup>
import { onMounted, ref } from 'vue'
import ShelterCard from '@/components/ShelterCard.vue'
import { getShelters } from '@/services/api'

const shelters = ref([])
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    shelters.value = await getShelters()
  } catch (requestError) {
    error.value = requestError.message
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <h1 class="text-h4 mb-6">Adăposturi</h1>

  <v-progress-linear v-if="loading" indeterminate />
  <v-alert v-else-if="error" type="error">{{ error }}</v-alert>
  <p v-else-if="shelters.length === 0">Nu sunt adăposturi adăugate încă.</p>

  <v-row v-else>
    <v-col v-for="shelter in shelters" :key="shelter.id" cols="12" sm="6" md="4">
      <ShelterCard :shelter="shelter" />
    </v-col>
  </v-row>
</template>
