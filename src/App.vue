<script setup lang="ts">
import { IonApp } from "@ionic/vue";
import { RouterView } from "vue-router";
import { onMounted } from "vue";
import { useChatStore } from "@/stores/useChatStore";
const { restoreSession } = useChatStore();

onMounted(async () => {
  await restoreSession();
});
</script>

<template>
  <ion-app>
    <RouterView />
  </ion-app>
</template>
