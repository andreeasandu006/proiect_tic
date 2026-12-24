async function get(path) {
  const response = await fetch(`/api/${path}`)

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
