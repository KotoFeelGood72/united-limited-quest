<template>
  <div class="message-list">
    <div
      v-for="message in messages"
      :key="message.id"
      class="message-item"
      :class="{ 'own-message': isOwnMessage(message) }"
    >
      <ion-avatar v-if="!isOwnMessage(message)">
        <img alt="Silhouette of a person's head" src="@/assets/wooman.jpeg" />
      </ion-avatar>
      <div class="message-content">
        <div class="message-header">
          <span class="message-sender">{{ message.sender }}</span>
          <span class="message-time">{{ formatMessageTime(message.timestamp) }}</span>
        </div>
        <div class="message-text">{{ message.message }}</div>
      </div>

      <IonAvatar v-if="isOwnMessage(message)">
        <img alt="Silhouette of a person's head" src="@/assets/man.jpeg"
      /></IonAvatar>
    </div>

    <div v-if="messages && messages.length === 0 && isConnected" class="empty-state">
      <ion-icon :icon="chatbubbleOutline" class="empty-icon"></ion-icon>
      <p>Начните общение! Отправьте первое сообщение.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, onMounted, watch, computed } from "vue";
import { IonIcon, IonAvatar } from "@ionic/vue";
import { chatbubbleOutline } from "ionicons/icons";
import { useChatStore, useChatStoreRefs } from "@/stores/useChatStore";
import { scrollToBottom } from "@/utils/chatUtils";

const { messages = [] } = useChatStoreRefs();
const { isOwnMessage, formatMessageTime } = useChatStore();

defineProps<{
  isConnected: boolean;
}>();

const scrollToBottomLocal = (): void => {
  nextTick(() => {
    scrollToBottom(".message-list");
  });
};

watch(
  messages,
  (newMessages, oldMessages) => {
    scrollToBottomLocal();
  },
  { deep: true }
);

onMounted(() => {
  scrollToBottomLocal();
});
</script>

<style scoped>
.message-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem;
  height: 100%;
  overflow-y: auto;
}

.message-item {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  animation: fadeIn 0.3s ease-in-out;
}

.message-item.own-message {
  flex-direction: row-reverse;
}

ion-avatar {
  width: 32px;
  height: 32px;
}

.message-content {
  max-width: 70%;
  background: white;
  border-radius: 12px;
  padding: 0.75rem 1rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: relative;
}

.own-message .message-content {
  background: #0054e9;
  color: white;
}

.message-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.25rem;
  font-size: 0.8rem;
  gap: 0.5rem;
}

.message-sender {
  font-weight: 600;
  color: #495057;
}

.own-message .message-sender {
  color: rgba(255, 255, 255, 0.9);
}

.message-time {
  color: #6c757d;
  font-size: 0.75rem;
}

.own-message .message-time {
  color: rgba(255, 255, 255, 0.7);
}

.message-text {
  line-height: 1.4;
  word-wrap: break-word;
  white-space: pre-wrap;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem 1rem;
  text-align: center;
  color: #6c757d;
}

.empty-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
  opacity: 0.5;
}

.empty-state p {
  margin: 0;
  font-size: 0.9rem;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Скроллбар */
.message-list::-webkit-scrollbar {
  width: 6px;
}

.message-list::-webkit-scrollbar-track {
  background: transparent;
}

.message-list::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.2);
  border-radius: 3px;
}

.message-list::-webkit-scrollbar-thumb:hover {
  background: rgba(0, 0, 0, 0.3);
}
</style>
