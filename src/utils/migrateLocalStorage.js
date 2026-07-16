import { ref, runTransaction } from 'firebase/database'
import { db } from '../firebase.js'

// Migração única dos dados da era localStorage (antes da sincronização via Firebase).
// Regra: cada dado local só sobe se o nó correspondente no Firebase ainda estiver vazio —
// via transação, então se dois aparelhos abrirem ao mesmo tempo, só o primeiro grava
// (o segundo aborta e passa a ler o que já está no servidor). Roda uma vez por aparelho
// (flag no localStorage); se falhar por falta de conexão, tenta de novo na próxima abertura.

const MIGRATED_FLAG = 'tailandia:migratedToFirebase'

const KEY_MAP = [
  ['tailandia:purchases', 'tailandia/purchases'],
  ['tailandia:categories', 'tailandia/categories'],
  ['tailandia:budgetTotal', 'tailandia/budgetTotal'],
  ['tailandia:defaultSplitArthur', 'tailandia/defaultSplitArthur'],
  ['tailandia:savingsGoal', 'tailandia/savingsGoal'],
  ['tailandia:savingsInitial', 'tailandia/savingsInitial'],
  ['tailandia:savingsSplitArthur', 'tailandia/savingsSplitArthur'],
  ['tailandia:savingsEntries', 'tailandia/savingsEntries'],
]

function readLocalValue(key) {
  try {
    const raw = window.localStorage.getItem(key)
    if (raw === null) return undefined
    const value = JSON.parse(raw)
    if (value === null || value === undefined) return undefined
    if (Array.isArray(value) && value.length === 0) return undefined
    return value
  } catch {
    return undefined
  }
}

export async function migrateLocalStorageToFirebase() {
  try {
    if (window.localStorage.getItem(MIGRATED_FLAG)) return

    const writes = []
    for (const [localKey, firebasePath] of KEY_MAP) {
      const value = readLocalValue(localKey)
      if (value === undefined) continue
      writes.push(
        // Retornar undefined aborta a transação — ou seja, grava apenas se o nó estiver vazio.
        runTransaction(ref(db, firebasePath), (current) => (current === null ? value : undefined)),
      )
    }

    await Promise.all(writes)
    window.localStorage.setItem(MIGRATED_FLAG, '1')
  } catch {
    // Sem conexão ou storage indisponível — a flag não é gravada, tenta na próxima abertura.
  }
}
