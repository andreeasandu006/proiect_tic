import { markRaw } from 'vue'
import { defineStore } from 'pinia'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from '@firebase/auth'
import { auth } from '@/firebase'

let authReadyPromise

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    initialized: false,
  }),

  actions: {
    initialize() {
      if (authReadyPromise) {
        return authReadyPromise
      }

      authReadyPromise = new Promise((resolve, reject) => {
        onAuthStateChanged(
          auth,
          (user) => {
            this.user = user ? markRaw(user) : null
            this.initialized = true
            resolve()
          },
          reject,
        )
      })

      return authReadyPromise
    },

    async register(email, password) {
      const credential = await createUserWithEmailAndPassword(auth, email, password)
      this.user = markRaw(credential.user)
    },

    async login(email, password) {
      const credential = await signInWithEmailAndPassword(auth, email, password)
      this.user = markRaw(credential.user)
    },

    async logout() {
      await signOut(auth)
      this.user = null
    },
  },
})
