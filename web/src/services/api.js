import { auth } from '@/firebase'

async function get(path) {
  const headers = {}

  if (auth.currentUser) {
    headers.Authorization = `Bearer ${await auth.currentUser.getIdToken()}`
  }

  const response = await fetch(`/api/${path}`, { headers })

  if (!response.ok) {
    throw new Error(`Cererea a eșuat (${response.status}).`)
  }

  return response.json()
}

export function getAnimals() {
  return get('animals')
}

export function getShelters() {
  return get('shelters')
}

export function getCurrentUser() {
  return get('auth/me')
}
