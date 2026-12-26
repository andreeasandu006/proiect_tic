<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const isRegister = computed(() => route.name === 'register')

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

async function submit() {
  error.value = ''
  loading.value = true

  try {
    if (isRegister.value) {
      await authStore.register(email.value, password.value)
    } else {
      await authStore.login(email.value, password.value)
    }

    const destination =
      typeof route.query.redirect === 'string' ? route.query.redirect : '/animals'
    await router.push(destination)
  } catch (requestError) {
    error.value = requestError.message
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <v-row justify="center">
    <v-col cols="12" sm="8" md="5" lg="4">
      <v-card class="pa-6">
        <v-card-title class="text-h5">
          {{ isRegister ? 'Creează un cont' : 'Conectare' }}
        </v-card-title>

        <v-card-text>
          <v-alert v-if="error" class="mb-4" type="error">{{ error }}</v-alert>

          <v-form @submit.prevent="submit">
            <v-text-field
              v-model="email"
              label="Email"
              type="email"
              autocomplete="email"
              required
            />
            <v-text-field
              v-model="password"
              label="Parolă"
              type="password"
              :autocomplete="isRegister ? 'new-password' : 'current-password'"
              :hint="isRegister ? 'Parola trebuie să aibă cel puțin 6 caractere.' : ''"
              persistent-hint
              required
            />
            <v-btn class="mt-4" color="primary" type="submit" :loading="loading" block>
              {{ isRegister ? 'Înregistrare' : 'Conectare' }}
            </v-btn>
          </v-form>

          <div class="mt-4 text-center">
            <RouterLink v-if="isRegister" to="/login">Am deja cont</RouterLink>
            <RouterLink v-else to="/register">Creează un cont nou</RouterLink>
          </div>
        </v-card-text>
      </v-card>
    </v-col>
  </v-row>
</template>
