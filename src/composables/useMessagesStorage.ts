import { ref } from 'vue'
import type { ChatMessage } from '@/types/chat'

export function useMessagesStorage(storageKey: string = 'chat_messages') {
  // Сохранение сообщений в localStorage
  const saveMessages = (messages: ChatMessage[]): void => {
    try {
      const messagesData = messages.map((msg) => ({
        ...msg,
        timestamp: msg.timestamp instanceof Date ? msg.timestamp.toISOString() : msg.timestamp,
      }))
      localStorage.setItem(storageKey, JSON.stringify(messagesData))
    } catch (error) {
      console.error('Ошибка сохранения сообщений в localStorage:', error)
    }
  }

  // Восстановление сообщений из localStorage
  const restoreMessages = (): ChatMessage[] => {
    try {
      const savedMessages = localStorage.getItem(storageKey)
      if (savedMessages) {
        const messagesData = JSON.parse(savedMessages)
        return messagesData.map((msg: any) => ({
          ...msg,
          timestamp: new Date(msg.timestamp),
        }))
      }
    } catch (error) {
      localStorage.removeItem(storageKey)
    }
    return []
  }

  // Очистка сообщений из localStorage
  // const clearMessages = (): void => {
  //   localStorage.removeItem(storageKey)
  // }

  // Добавление сообщения в массив и сохранение
  const addMessage = (messages: ChatMessage[], message: ChatMessage): void => {
    messages.push(message)

    // Ограничиваем количество сообщений (последние 100)
    if (messages.length > 100) {
      const removedCount = messages.length - 100
      messages.splice(0, removedCount)
      console.log(`🗑️ Удалено ${removedCount} старых сообщений`)
    }

    // Сохраняем в localStorage
    saveMessages(messages)
  }

  // Очистка сообщений из массива и localStorage
  const clearAllMessages = (messages: ChatMessage[]): void => {
    messages.splice(0, messages.length)
    // clearMessages()
    console.log('🗑️ Сообщения очищены')
  }

  return {
    saveMessages,
    restoreMessages,
    // clearMessages,
    addMessage,
    clearAllMessages,
  }
}
