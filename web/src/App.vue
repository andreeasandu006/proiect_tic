<template>
  <v-app>
    <v-app-bar color="primary">
      <v-app-bar-title>Adăposturi de animale</v-app-bar-title>
      <v-btn to="/animals">Animale</v-btn>
      <v-btn to="/shelters">Adăposturi</v-btn>
    </v-app-bar>

    <v-main class="bg-grey-lighten-4">
      <v-container class="py-8">
        <RouterView />
      </v-container>
    </v-main>
  </v-app>
</template>
