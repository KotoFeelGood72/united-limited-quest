<template>
  <ion-page class="chat-page">
    <ion-header>
      <ion-toolbar>
        <template v-for="(status, index) in connectionStatuses" :key="index">
          <ion-chip v-if="status.condition" :color="status.color">
            <ion-row>
              <ion-col class="icon-col">
                <ion-icon
                  :icon="status.icon"
                  :color="status.iconColor"
                  size="small"
                ></ion-icon>
              </ion-col>
              <ion-col>
                <ion-label>{{ status.label }}</ion-label>
              </ion-col>
            </ion-row>
          </ion-chip>
        </template>
        <ion-title>Чат</ion-title>
        <ion-buttons slot="end">
          <ion-button @click="handleLogout" fill="clear">
            <ion-icon :icon="logOut" slot="icon-only"></ion-icon>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="chat-content">
      <MessageList :isConnected="connectionState.isConnected" />
    </ion-content>

    <ion-footer>
      <MessageInput :isConnected="connectionState.isConnected" />
    </ion-footer>
  </ion-page>
</template>

<script setup lang="ts">
import { useRouter } from "vue-router";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonIcon,
  IonContent,
  IonFooter,
  IonChip,
  IonLabel,
} from "@ionic/vue";
import { logOut } from "ionicons/icons";

import { useChatStore, useChatStoreRefs } from "@/stores/useChatStore";
import { useNetworkStatus } from "@/composables/useNetworkStatus";
import { useConnectionStatus } from "@/composables/useConnectionStatus";
import MessageList from "./MessageList.vue";
import MessageInput from "./MessageInput.vue";

const { connectionState } = useChatStoreRefs();
const { logout } = useChatStore();

const router = useRouter();
const networkStatus = useNetworkStatus();

const { connectionStatuses } = useConnectionStatus(
  () => connectionState.value.isConnected,
  () => connectionState.value.isConnecting,
  () => networkStatus.isOnline.value
);

const handleLogout = async (): Promise<void> => {
  try {
    await logout();
    router.push("/auth");
  } catch (error) {
    console.error("Ошибка при выходе:", error);
  }
};
</script>

<style scoped>
.chat-page {
  max-width: 600px;
  padding: 20px;
  margin: 40px auto;
  border: 1px solid #e9ecef;
  border-radius: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.icon-col {
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
