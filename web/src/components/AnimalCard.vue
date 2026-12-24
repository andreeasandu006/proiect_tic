<script setup>
defineProps({
  animal: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <v-card height="100%">
    <v-card-title>{{ animal.name }}</v-card-title>
    <v-card-text>
      <div>Specie: {{ animal.species }}</div>
      <div>Vârstă: {{ animal.age }} ani</div>
      <div>Status: {{ animal.status }}</div>
      <div>Adăpost: {{ animal.shelter?.name || 'Nespecificat' }}</div>
    </v-card-text>
  </v-card>
</template>
