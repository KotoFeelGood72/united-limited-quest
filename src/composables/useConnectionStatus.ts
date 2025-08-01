import { computed } from 'vue'
import { warning, refresh, checkmarkCircle, wifi } from 'ionicons/icons'

export function useConnectionStatus(
  isConnected: () => boolean,
  isConnecting: () => boolean,
  isNetworkOnline: () => boolean,
) {
  // Массив состояний подключения
  const connectionStatuses = computed(() => [
    {
      condition: !isNetworkOnline(),
      label: 'Нет подключения к интернету',
      icon: wifi,
      iconColor: 'primary',
      color: 'danger',
    },
    {
      condition: isNetworkOnline() && !isConnected() && isConnecting(),
      label: 'Подключение к серверу...',
      icon: refresh,
      iconColor: 'warning',
      color: 'warning',
    },
    {
      condition: isNetworkOnline() && !isConnected() && !isConnecting(),
      label: 'Нет подключения к серверу',
      icon: warning,
      iconColor: 'warning',
      color: 'warning',
    },
    {
      condition: isNetworkOnline() && isConnected(),
      label: 'Подключено',
      icon: checkmarkCircle,
      iconColor: 'success',
      color: 'success',
    },
  ])

  return {
    connectionStatuses,
  }
}
