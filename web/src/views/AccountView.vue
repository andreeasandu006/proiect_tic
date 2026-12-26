<script setup>
import { onMounted, ref } from 'vue'
import { getCurrentUser } from '@/services/api'

const account = ref(null)
const error = ref('')

onMounted(async () => {
  try {
    account.value = await getCurrentUser()
  } catch (requestError) {
    error.value = requestError.message
  }
})
</script>

<template>
  <h1 class="text-h4 mb-6">Contul meu</h1>

  <v-alert v-if="error" type="error">{{ error }}</v-alert>
  <v-card v-else-if="account" class="pa-4">
    <p>Email: {{ account.email }}</p>
    <p class="mt-2">ID utilizator: {{ account.uid }}</p>
    <p class="mt-4">API-ul a verificat tokenul de conectare.</p>
  </v-card>
  <v-progress-linear v-else indeterminate />
</template>
