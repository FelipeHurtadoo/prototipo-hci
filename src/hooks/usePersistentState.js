import { useEffect, useState } from 'react'

const PREFIX = 'calljob:'

/**
 * Estado que sobrevive a un refresco del navegador.
 * Se usa para que una sesion de prueba de usabilidad no se pierda
 * si el moderador recarga la pagina por accidente.
 */
export function usePersistentState(key, initialValue) {
  const storageKey = PREFIX + key

  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(storageKey)
      return raw !== null ? JSON.parse(raw) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(value))
    } catch {
      /* almacenamiento no disponible: el prototipo sigue funcionando en memoria */
    }
  }, [storageKey, value])

  return [value, setValue]
}

/** Borra todo el estado del prototipo. Usado por "Reiniciar prototipo". */
export function clearPrototypeState() {
  try {
    Object.keys(window.localStorage)
      .filter((k) => k.startsWith(PREFIX))
      .forEach((k) => window.localStorage.removeItem(k))
  } catch {
    /* sin almacenamiento no hay nada que limpiar */
  }
}
