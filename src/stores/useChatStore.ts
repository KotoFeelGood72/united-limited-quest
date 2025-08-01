import { defineStore, storeToRefs } from 'pinia'
import { computed } from 'vue'
import { validateText, cleanText, formatMessageTime, isOwnMessage } from '@/utils/chatUtils'
import { chatsHub } from '@/services/ChatsHub'
import type { ChatSettings, ChatMessage } from '@/types/chat'
import { signalRService } from '@/services/signalRService'
import { useMessagesStorage } from '@/composables/useMessagesStorage'

export const useChatStore = defineStore('chat', {
  state: () => ({
    currentUser: '' as string,
    isAuthenticated: false as boolean,
    isLoading: false as boolean,
    error: null as any,
    connectionState: signalRService.connectionState,
  }),

  getters: {
    messages: () => signalRService.messages.value,
  },

  actions: {
    // Авторизация пользователя
    async authenticate() {
      if (!validateText(this.currentUser)) {
        throw new Error('Никнейм не может быть пустым')
      }
      try {
        this.isLoading = true
        this.error = null
        this.currentUser = cleanText(this.currentUser)
        this.isAuthenticated = true
        localStorage.setItem('chat_nickname', this.currentUser)

        const settings: ChatSettings = {
          serverUrl: '',
          hubName: 'messenger/hub',
          autoReconnect: true,
          maxReconnectAttempts: 5,
        }

        await chatsHub.connect(settings)
      } catch (error) {
        throw error
      } finally {
        this.isLoading = false
      }
    },

    // Выход из чата
    async logout() {
      try {
        await chatsHub.disconnect()

        this.currentUser = ''
        this.isAuthenticated = false

        localStorage.removeItem('chat_nickname')

        // signalRService.clearMessages()
      } catch (err) {
        console.error('Ошибка при выходе:', err)
      }
    },

    formatMessageTime(timestamp: Date) {
      return formatMessageTime(timestamp)
    },
    isOwnMessage(message: ChatMessage) {
      return isOwnMessage(message, this.currentUser)
    },

    // Восстановление сессии
    async restoreSession() {
      const savedNickname = localStorage.getItem('chat_nickname')

      if (savedNickname && !this.isAuthenticated) {
        this.currentUser = savedNickname
        this.isAuthenticated = true

        // Восстанавливаем сообщения из composable
        const { restoreMessages } = useMessagesStorage()
        signalRService.messages.value = restoreMessages()

        if (
          !signalRService.connectionState.isConnected &&
          !signalRService.connectionState.isConnecting
        ) {
          try {
            const settings: ChatSettings = {
              serverUrl: '',
              hubName: 'messenger/hub',
              autoReconnect: true,
              maxReconnectAttempts: 5,
            }

            await chatsHub.connect(settings)
          } catch (error) {
            console.error('Ошибка восстановления подключения', error)
          }
        }
      }
    },

    // Отправка сообщения
    async sendMessage(message: string) {
      if (!this.isAuthenticated) {
        throw new Error('Пользователь не авторизован')
      }

      if (!validateText(message)) {
        throw new Error('Сообщение не может быть пустым')
      }
      await chatsHub.sendMessage(this.currentUser, cleanText(message))
    },
  },
})

export const useChatStoreRefs = () => storeToRefs(useChatStore())
