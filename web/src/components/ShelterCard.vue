<script setup>
defineProps({
  shelter: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <v-card height="100%">
    <v-card-title>{{ shelter.name }}</v-card-title>
    <v-card-text>
      <div>Oraș: {{ shelter.city }}</div>
      <div>Capacitate: {{ shelter.capacity }} animale</div>
    </v-card-text>
  </v-card>
</template>
