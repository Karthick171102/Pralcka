import { useSyncExternalStore } from 'react'

const EMPTY = []

function readList(key) {
  if (typeof window === 'undefined') return EMPTY
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return EMPTY
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : EMPTY
  } catch {
    return EMPTY
  }
}

function createListStore(key, max) {
  let cache = readList(key)
  const listeners = new Set()

  const publish = (next) => {
    cache = next
    try {
      window.localStorage.setItem(key, JSON.stringify(next))
    } catch {
      /* storage may be unavailable */
    }
    listeners.forEach((listener) => listener())
  }

  const subscribe = (listener) => {
    listeners.add(listener)
    return () => listeners.delete(listener)
  }

  if (typeof window !== 'undefined') {
    window.addEventListener('storage', (event) => {
      if (event.key === key) {
        cache = readList(key)
        listeners.forEach((listener) => listener())
      }
    })
  }

  return {
    subscribe,
    getSnapshot: () => cache,
    add(value) {
      if (!value) return
      const next = [value, ...cache.filter((item) => item !== value)].slice(0, max)
      publish(next)
    },
    remove(value) {
      publish(cache.filter((item) => item !== value))
    },
    toggle(value) {
      if (cache.includes(value)) {
        publish(cache.filter((item) => item !== value))
      } else if (cache.length < max) {
        publish([...cache, value])
      }
    },
    clear() {
      publish([])
    },
    isFull: () => cache.length >= max,
  }
}

export const compareStore = createListStore('pralcka:compare', 3)
const recentStore = createListStore('pralcka:recent', 6)

const getEmptySnapshot = () => EMPTY

export function useCompare() {
  const items = useSyncExternalStore(compareStore.subscribe, compareStore.getSnapshot, getEmptySnapshot)
  return {
    items,
    count: items.length,
    add: compareStore.add,
    remove: compareStore.remove,
    toggle: compareStore.toggle,
    clear: compareStore.clear,
    isFull: items.length >= 3,
    has: (slug) => items.includes(slug),
  }
}

export function useRecentlyViewed() {
  const items = useSyncExternalStore(recentStore.subscribe, recentStore.getSnapshot, getEmptySnapshot)
  return {
    items,
    add: recentStore.add,
    clear: recentStore.clear,
  }
}

export function trackRecentlyViewed(slug) {
  recentStore.add(slug)
}
