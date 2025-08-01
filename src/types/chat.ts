export interface ChatMessage {
  // Имя отправителя
  sender: string
  // Текст сообщения
  message: string
  // Время отправки
  timestamp: Date
  // Уникальный идентификатор сообщения
  id: string
}

export interface ConnectionState {
  // Статус подключения
  isConnected: boolean
  // Статус подключения к серверу
  isConnecting: boolean
  // Сообщение об ошибке
  error: string | null
}

export interface User {
  // Никнейм пользователя
  nickname: string
  // Время последней активности
  lastSeen: Date
}

export interface ChatSettings {
  // URL сервера SignalR
  serverUrl: string
  // Имя хаба
  hubName: string
  // Автоматическое переподключение
  autoReconnect: boolean
  // Максимальное количество попыток переподключения
  maxReconnectAttempts: number
}
