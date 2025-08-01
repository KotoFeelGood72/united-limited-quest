<template>
  <div class="message-input-container">
    <form @submit.prevent="handleSubmit" class="message-input-form">
      <ion-textarea
        class="input-item"
        v-model="messageText"
        placeholder="Введите сообщение..."
        :disabled="!isConnected || isLoading"
        :rows="1"
        :auto-grow="true"
        :maxlength="1000"
        @keydown.enter.prevent="handleEnterKey"
      ></ion-textarea>

      <ion-button
        type="submit"
        :disabled="!isConnected || isLoading"
        class="send-button"
        fill="clear"
      >
        <ion-icon
          :icon="isLoading ? time : send"
          :color="isConnected ? 'primary' : 'medium'"
        ></ion-icon>
      </ion-button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { IonTextarea, IonButton, IonIcon } from "@ionic/vue";
import { send, time } from "ionicons/icons";
import { useChatStore } from "@/stores/useChatStore";

const props = defineProps<{
  isConnected: boolean;
}>();

const { sendMessage } = useChatStore();

const messageText = ref("");
const isLoading = ref(false);

const handleSubmit = async (): Promise<void> => {
  if (!props.isConnected) return;

  try {
    isLoading.value = true;
    await sendMessage(messageText.value);
    messageText.value = "";
  } catch (error) {
    console.error("Ошибка отправки сообщения:", error);
  } finally {
    isLoading.value = false;
  }
};

const handleEnterKey = (event: KeyboardEvent): void => {
  if (event.shiftKey) {
    return;
  }
  handleSubmit();
};
</script>

<style scoped>
.message-input-form {
  display: flex;
  align-items: flex-end;
  gap: 0.5rem;
}

.input-item {
  flex: 1;
  --background: #f8f9fa;
  --border-radius: 20px;
  --border-color: #e9ecef;
  --border-width: 1px;
  --padding-start: 2rem;
  --padding-end: 2rem;
  --padding-top: 1rem;
  --padding-bottom: 1rem;
}

.input-item:focus-within {
  --background: #eaeceebd;
}

.send-button {
  --padding-start: 0.5rem;
  --padding-end: 0.5rem;
  --border-radius: 50%;
  width: 40px;
  height: 40px;
  margin: 0;
}

.send-button:disabled {
  --color: #adb5bd;
}

.send-button {
  transition: all 0.2s ease;
}

.send-button:not(:disabled):hover {
  transform: scale(1.05);
}

.send-button:not(:disabled):active {
  transform: scale(0.95);
}
</style>
