import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'

const ToastContext = createContext(null)

let counter = 0

/**
 * Mensajes temporales de confirmacion (principio HCI: feedback inmediato).
 * Se anuncian tambien via aria-live para lectores de pantalla.
 */
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const timers = useRef({})

  const dismiss = useCallback((id) => {
    setToasts((list) => list.filter((t) => t.id !== id))
    clearTimeout(timers.current[id])
    delete timers.current[id]
  }, [])

  const toast = useCallback(
    (message, options = {}) => {
      const id = ++counter
      const item = {
        id,
        message,
        tone: options.tone || 'success',
        action: options.action || null,
        duration: options.duration ?? 2600,
      }
      setToasts((list) => [...list.slice(-2), item])
      timers.current[id] = setTimeout(() => dismiss(id), item.duration)
      return id
    },
    [dismiss],
  )

  const value = useMemo(() => ({ toast, dismiss, toasts }), [toast, dismiss, toasts])

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast debe usarse dentro de ToastProvider')
  return ctx
}
