<template>
  <ion-card class="auth-form">
    <div class="auth-card">
      <ion-icon :icon="chatbubbleEllipses" class="auth-icon" color="primary"></ion-icon>
      <ion-card-header>
        <ion-card-subtitle>Введите ваш никнейм для входа</ion-card-subtitle>
        <ion-card-title>Добро пожаловать в чат</ion-card-title>
      </ion-card-header>

      <ion-card-content>
        <form @submit.prevent="login()" class="auth-form">
          <ion-item>
            <ion-input
              label="Никнейм: "
              v-model="currentUser"
              fill="solid"
              type="text"
              placeholder="Введите ваш никнейм"
              :disabled="isLoading"
              required
              autocomplete="off"
              @keyup.enter="login()"
            ></ion-input>
          </ion-item>

          <ion-button
            type="submit"
            expand="block"
            :disabled="!currentUser.trim() || isLoading"
            class="auth-button"
          >
            <ion-spinner v-if="isLoading" name="crescent"></ion-spinner>
            <span v-else>Войти в чат</span>
          </ion-button>
        </form>
      </ion-card-content>

      <ion-alert
        :is-open="!!error"
        header="Ошибка"
        :message="error"
        :buttons="['OK']"
        @didDismiss="clearError"
      ></ion-alert>
    </div>
  </ion-card>
</template>

<script setup lang="ts">
import { useRouter } from "vue-router";
import {
  IonItem,
  IonInput,
  IonButton,
  IonIcon,
  IonSpinner,
  IonAlert,
  IonCard,
  IonCardHeader,
  IonCardContent,
  IonCardTitle,
  IonCardSubtitle,
} from "@ionic/vue";
import { chatbubbleEllipses } from "ionicons/icons";
import { useChatStore, useChatStoreRefs } from "@/stores/useChatStore";

const { authenticate } = useChatStore();
const { isLoading, error, isAuthenticated, currentUser } = useChatStoreRefs();

const router = useRouter();

const clearError = (): void => {
  error.value = null;
};

const login = () => {
  authenticate();
  if (isAuthenticated) {
    router.push({ name: "chat" });
  }
};
</script>

<style scoped>
.auth-card {
  text-align: center;
}

.auth-form {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.auth-icon {
  font-size: 3rem;
}
</style>
