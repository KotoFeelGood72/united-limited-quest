import { HubConnection, HubConnectionBuilder, LogLevel } from '@microsoft/signalr'
import type { ChatMessage, ChatSettings } from '@/types/chat'
import { signalRService } from './signalRService'
import { generateMessageId } from '@/utils/chatUtils'

export class ChatsHub {
  private connection: HubConnection | null = null
  private settings: ChatSettings | null = null

  public async connect(settings: ChatSettings): Promise<void> {
    this.settings = settings
    try {
      signalRService.updateConnectionState(false, true, null)
      const hubUrl = settings.serverUrl
        ? `${settings.serverUrl}/${settings.hubName}`
        : `/${settings.hubName}`
      this.connection = new HubConnectionBuilder()
        .withUrl(hubUrl)
        .withAutomaticReconnect([0, 2000, 5000, 10000, 20000, 30000])
        .configureLogging(LogLevel.Information)
        .build()

      await this.connection.start()

      this.connection.on('ReceiveMessage', (sender: string, message: string, timestamp: string) => {
        let messageTime: Date
        try {
          messageTime = new Date(timestamp)
          if (isNaN(messageTime.getTime())) {
            messageTime = new Date()
          }
        } catch (error) {
          messageTime = new Date()
        }
        const chatMessage: ChatMessage = {
          id: generateMessageId(),
          sender,
          message,
          timestamp: messageTime,
        }
        signalRService.addMessage(chatMessage)
      })
      signalRService.updateConnectionState(true, false, null)
    } catch (error) {
      signalRService.updateConnectionState(
        false,
        false,
        error instanceof Error ? error.message : 'Ошибка подключения',
      )
      throw error
    }
  }

  public async disconnect(): Promise<void> {
    if (this.connection) {
      try {
        await this.connection.stop()
        signalRService.updateConnectionState(false, false, null)
      } catch (error) {
        signalRService.updateConnectionState(
          false,
          false,
          error instanceof Error ? error.message : 'Ошибка отключения',
        )
        throw error
      }
    }
  }

  public async sendMessage(sender: string, message: string): Promise<void> {
    if (!this.connection) {
      throw new Error('Нет подключения к чату')
    }
    await this.connection.invoke('SendMessage', sender, message)
  }
}

export const chatsHub = new ChatsHub()
