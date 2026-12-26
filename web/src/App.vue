<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const router = useRouter()
const logoutError = ref('')

async function logout() {
  logoutError.value = ''

  try {
    await authStore.logout()
    await router.push('/login')
  } catch (error) {
    logoutError.value = error.message
  }
}
</script>

<template>
  <v-app>
    <v-app-bar color="primary">
      <v-app-bar-title>Adăposturi de animale</v-app-bar-title>
      <v-btn to="/animals">Animale</v-btn>
      <v-btn to="/shelters">Adăposturi</v-btn>
      <template v-if="authStore.user">
        <v-btn to="/account">Contul meu</v-btn>
        <span class="mx-2">{{ authStore.user.email }}</span>
        <v-btn @click="logout">Deconectare</v-btn>
      </template>
      <template v-else>
        <v-btn to="/login">Conectare</v-btn>
        <v-btn to="/register">Înregistrare</v-btn>
      </template>
    </v-app-bar>

    <v-main class="bg-grey-lighten-4">
      <v-container class="py-8">
        <v-alert v-if="logoutError" class="mb-4" type="error">{{ logoutError }}</v-alert>
        <RouterView />
      </v-container>
    </v-main>
  </v-app>
</template>
