import { createContext, useCallback, useContext, useMemo } from 'react'
import { useFirebaseState } from '../hooks/useFirebaseState.js'
import { generateId } from '../utils/id.js'
import { DEFAULT_CATEGORIES } from '../utils/constants.js'

const STORAGE_PREFIX = 'tailandia/'

const AppDataContext = createContext(null)

export function AppDataProvider({ children }) {
  const [purchases, setPurchases] = useFirebaseState(`${STORAGE_PREFIX}purchases`, [])
  const [categories, setCategories] = useFirebaseState(`${STORAGE_PREFIX}categories`, DEFAULT_CATEGORIES)
  const [budgetTotal, setBudgetTotal] = useFirebaseState(`${STORAGE_PREFIX}budgetTotal`, 0)
  const [defaultSplitArthur, setDefaultSplitArthur] = useFirebaseState(`${STORAGE_PREFIX}defaultSplitArthur`, 50)

  const [savingsGoal, setSavingsGoal] = useFirebaseState(`${STORAGE_PREFIX}savingsGoal`, 0)
  const [savingsInitial, setSavingsInitial] = useFirebaseState(`${STORAGE_PREFIX}savingsInitial`, 0)
  const [savingsSplitArthur, setSavingsSplitArthur] = useFirebaseState(`${STORAGE_PREFIX}savingsSplitArthur`, 50)
  const [savingsEntries, setSavingsEntries] = useFirebaseState(`${STORAGE_PREFIX}savingsEntries`, [])

  const addPurchase = useCallback(
    (data) => {
      const purchase = { ...data, id: generateId() }
      setPurchases((prev) => [...prev, purchase])
      return purchase
    },
    [setPurchases],
  )

  const updatePurchase = useCallback(
    (id, data) => {
      setPurchases((prev) => prev.map((p) => (p.id === id ? { ...p, ...data, id } : p)))
    },
    [setPurchases],
  )

  const deletePurchase = useCallback(
    (id) => {
      setPurchases((prev) => prev.filter((p) => p.id !== id))
    },
    [setPurchases],
  )

  const addCategory = useCallback(
    (name) => {
      const trimmed = name.trim()
      if (!trimmed) return null
      const existing = categories.find((c) => c.toLowerCase() === trimmed.toLowerCase())
      if (existing) return existing
      setCategories((prev) => {
        const alreadyThere = prev.some((c) => c.toLowerCase() === trimmed.toLowerCase())
        return alreadyThere ? prev : [...prev, trimmed]
      })
      return trimmed
    },
    [categories, setCategories],
  )

  const addSavingsEntry = useCallback(
    (data) => {
      const entry = { ...data, id: generateId() }
      setSavingsEntries((prev) => [...prev, entry])
      return entry
    },
    [setSavingsEntries],
  )

  const updateSavingsEntry = useCallback(
    (id, data) => {
      setSavingsEntries((prev) => prev.map((e) => (e.id === id ? { ...e, ...data, id } : e)))
    },
    [setSavingsEntries],
  )

  const deleteSavingsEntry = useCallback(
    (id) => {
      setSavingsEntries((prev) => prev.filter((e) => e.id !== id))
    },
    [setSavingsEntries],
  )

  const value = useMemo(
    () => ({
      purchases,
      addPurchase,
      updatePurchase,
      deletePurchase,

      categories,
      addCategory,

      budgetTotal,
      setBudgetTotal,
      defaultSplitArthur,
      setDefaultSplitArthur,

      savingsGoal,
      setSavingsGoal,
      savingsInitial,
      setSavingsInitial,
      savingsSplitArthur,
      setSavingsSplitArthur,
      savingsEntries,
      addSavingsEntry,
      updateSavingsEntry,
      deleteSavingsEntry,
    }),
    [
      purchases,
      addPurchase,
      updatePurchase,
      deletePurchase,
      categories,
      addCategory,
      budgetTotal,
      setBudgetTotal,
      defaultSplitArthur,
      setDefaultSplitArthur,
      savingsGoal,
      setSavingsGoal,
      savingsInitial,
      setSavingsInitial,
      savingsSplitArthur,
      setSavingsSplitArthur,
      savingsEntries,
      addSavingsEntry,
      updateSavingsEntry,
      deleteSavingsEntry,
    ],
  )

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>
}

export function useAppData() {
  const ctx = useContext(AppDataContext)
  if (!ctx) {
    throw new Error('useAppData deve ser usado dentro de um AppDataProvider')
  }
  return ctx
}
