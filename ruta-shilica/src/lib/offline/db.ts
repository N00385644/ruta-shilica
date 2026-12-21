/**
 * Almacenamiento local de fichas guardadas (IndexedDB).
 *
 * La PWA no promete disponibilidad permanente ni mapas completos sin red.
 * Aquí solo se guardan fichas ya descargadas por la persona usuaria, y la
 * interfaz muestra siempre la fecha en que se guardaron.
 */

const DB_NAME = 'ruta-shilica'
const DB_VERSION = 1
const STORE = 'saved-places'

export interface SavedPlace {
  readonly slug: string
  readonly title: string
  readonly summary: string
  readonly savedAt: string
}

function hasIndexedDb(): boolean {
  return typeof indexedDB !== 'undefined'
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)

    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { keyPath: 'slug' })
      }
    }

    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error ?? new Error('No se pudo abrir IndexedDB.'))
  })
}

function runTransaction<T>(
  mode: IDBTransactionMode,
  operation: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  return openDatabase().then(
    (db) =>
      new Promise<T>((resolve, reject) => {
        const transaction = db.transaction(STORE, mode)
        const request = operation(transaction.objectStore(STORE))

        request.onsuccess = () => resolve(request.result)
        request.onerror = () => reject(request.error ?? new Error('Operación local fallida.'))
        transaction.oncomplete = () => db.close()
        transaction.onerror = () => {
          db.close()
          reject(transaction.error ?? new Error('Transacción local fallida.'))
        }
      }),
  )
}

const memoryFallback = new Map<string, SavedPlace>()

export async function listSavedPlaces(): Promise<SavedPlace[]> {
  if (!hasIndexedDb()) return [...memoryFallback.values()]

  try {
    const rows = await runTransaction<SavedPlace[]>('readonly', (store) => store.getAll())
    return rows.sort((a, b) => b.savedAt.localeCompare(a.savedAt))
  } catch {
    return [...memoryFallback.values()]
  }
}

export async function savePlace(place: SavedPlace): Promise<void> {
  memoryFallback.set(place.slug, place)
  if (!hasIndexedDb()) return

  try {
    await runTransaction('readwrite', (store) => store.put(place))
  } catch {
    // La copia en memoria mantiene la función dentro de esta sesión.
  }
}

export async function removePlace(slug: string): Promise<void> {
  memoryFallback.delete(slug)
  if (!hasIndexedDb()) return

  try {
    await runTransaction('readwrite', (store) => store.delete(slug))
  } catch {
    // Nada más que hacer: la copia en memoria ya se eliminó.
  }
}

export async function isPlaceSaved(slug: string): Promise<boolean> {
  const saved = await listSavedPlaces()
  return saved.some((place) => place.slug === slug)
}
