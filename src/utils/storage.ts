import type { PersistedConfiguration } from '../interfaces/types'

const STORAGE_KEY = 'wyze-bundle-builder-config'

export function loadConfiguration(): PersistedConfiguration | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null

    const parsed = JSON.parse(raw) as PersistedConfiguration
    if (!parsed.quantities || !parsed.activeVariants || !parsed.openStepId) {
      return null
    }

    return parsed
  } catch {
    return null
  }
}

export function saveConfiguration(config: PersistedConfiguration): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(config))
}

export function clearSavedConfiguration(): void {
  localStorage.removeItem(STORAGE_KEY)
}
