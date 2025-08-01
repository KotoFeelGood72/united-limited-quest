// Генерация уникального ID для сообщения
export function generateMessageId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

// Форматирование времени сообщения
export function formatMessageTime(timestamp: Date): string {
  try {
    const now = new Date()
    const messageDate = new Date(timestamp)

    // Проверяем, что дата валидна
    if (isNaN(messageDate.getTime())) {
      return 'Сейчас'
    }

    // Если сообщение сегодня
    if (messageDate.toDateString() === now.toDateString()) {
      return messageDate.toLocaleTimeString('ru-RU', {
        hour: '2-digit',
        minute: '2-digit',
      })
    }

    // Если сообщение вчера
    const yesterday = new Date(now)
    yesterday.setDate(yesterday.getDate() - 1)
    if (messageDate.toDateString() === yesterday.toDateString()) {
      return `Вчера ${messageDate.toLocaleTimeString('ru-RU', {
        hour: '2-digit',
        minute: '2-digit',
      })}`
    }

    // Для более старых сообщений
    return messageDate.toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch (error) {
    console.error('Ошибка форматирования времени:', error)
    return 'Сейчас'
  }
}

// Проверка, является ли сообщение от текущего пользователя
export function isOwnMessage(message: { sender: string }, currentUser: string): boolean {
  return message.sender === currentUser
}

// Валидация текстового поля
export function validateText(text: string): boolean {
  return text.trim().length > 0
}

// Очистка текста от лишних пробелов
export function cleanText(text: string): string {
  return text.trim()
}

// Прокрутка к последнему сообщению
export function scrollToBottom(selector: string = '.message-list'): void {
  const element = document.querySelector(selector)
  if (element) {
    element.scrollTop = element.scrollHeight
  }
}
