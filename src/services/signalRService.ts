import { ref, reactive } from 'vue'
import type { ChatMessage, ConnectionState } from '@/types/chat'
import { useMessagesStorage } from '@/composables/useMessagesStorage'

export class SignalRService {
  private messagesStorage = useMessagesStorage()

  // Connection state
  public connectionState = reactive<ConnectionState>({
    isConnected: false,
    isConnecting: false,
    error: null,
  })

  public messages = ref<ChatMessage[]>([])

  public updateConnectionState(
    isConnected: boolean,
    isConnecting: boolean,
    error: string | null = null,
  ): void {
    this.connectionState.isConnected = isConnected
    this.connectionState.isConnecting = isConnecting
    this.connectionState.error = error
  }

  public addMessage(message: ChatMessage): void {
    this.messages.value.push(message)

    if (this.messages.value.length > 100) {
      const removedCount = this.messages.value.length - 100
      this.messages.value = this.messages.value.slice(-100)
    }

    // Сохраняем сообщения в localStorage после добавления
    this.messagesStorage.saveMessages(this.messages.value)
  }
}

export const signalRService = new SignalRService()
