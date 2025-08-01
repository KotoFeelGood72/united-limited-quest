import { ref, onMounted, onUnmounted, readonly } from 'vue'

export function useNetworkStatus() {
  const isOnline = ref<boolean>(true)
  const isChecking = ref<boolean>(false)
  const lastCheckTime = ref<Date | null>(null)
  const checkInterval = ref<number | null>(null)

  // Проверка подключения к интернету
  const checkNetworkConnection = async (): Promise<boolean> => {
    if (isChecking.value) return isOnline.value

    try {
      isChecking.value = true

      // Создаем Promise с таймаутом
      const timeoutPromise = new Promise<never>((_, reject) => {
        setTimeout(() => reject(new Error('Timeout')), 3000)
      })

      // Проверяем подключение к интернету несколькими способами
      let response: Response

      try {
        // Сначала пробуем через прокси
        response = await Promise.race([
          fetch('/network-check/', {
            method: 'HEAD',
            cache: 'no-cache',
          }),
          timeoutPromise,
        ])
      } catch (proxyError) {
        console.log('⚠️ Прокси недоступен, пробуем прямую проверку...')

        // Fallback: прямая проверка через Google
        response = await Promise.race([
          fetch('https://www.google.com/', {
            method: 'HEAD',
            cache: 'no-cache',
            mode: 'no-cors',
          }),
          timeoutPromise,
        ])
      }

      const wasOnline = isOnline.value
      isOnline.value = response.ok
      lastCheckTime.value = new Date()

      if (wasOnline !== isOnline.value) {
        console.log(`🌐 Состояние сети изменилось: ${isOnline.value ? 'онлайн' : 'офлайн'}`)
      }

      return isOnline.value
    } catch (error) {
      const wasOnline = isOnline.value
      isOnline.value = false
      lastCheckTime.value = new Date()

      if (wasOnline !== isOnline.value) {
        console.log('🌐 Сеть недоступна:', error)
      }

      return false
    } finally {
      isChecking.value = false
    }
  }

  /**
   * Запуск периодической проверки сети
   */
  const startNetworkMonitoring = (intervalMs: number = 5000): void => {
    if (checkInterval.value) {
      clearInterval(checkInterval.value)
    }

    checkInterval.value = setInterval(() => {
      checkNetworkConnection()
    }, intervalMs)
    checkNetworkConnection()
  }

  /**
   * Остановка периодической проверки сети
   */
  const stopNetworkMonitoring = (): void => {
    if (checkInterval.value) {
      clearInterval(checkInterval.value)
      checkInterval.value = null
      console.log('🛑 Мониторинг сети остановлен')
    }
  }

  /**
   * Принудительная проверка сети
   */
  const forceCheck = async (): Promise<boolean> => {
    console.log('🔧 Принудительная проверка сети...')
    return await checkNetworkConnection()
  }

  /**
   * Получение информации о состоянии сети
   */
  const getNetworkInfo = () => {
    return {
      isOnline: isOnline.value,
      isChecking: isChecking.value,
      lastCheckTime: lastCheckTime.value,
      hasActiveMonitoring: !!checkInterval.value,
    }
  }

  // Автоматический запуск мониторинга при монтировании
  onMounted(() => {
    startNetworkMonitoring()
  })

  // Очистка при размонтировании
  onUnmounted(() => {
    stopNetworkMonitoring()
  })

  return {
    // Состояние
    isOnline: readonly(isOnline),
    isChecking: readonly(isChecking),
    lastCheckTime: readonly(lastCheckTime),

    // Методы
    checkNetworkConnection,
    startNetworkMonitoring,
    stopNetworkMonitoring,
    forceCheck,
    getNetworkInfo,
  }
}
