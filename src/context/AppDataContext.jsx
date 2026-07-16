import { createContext, useCallback, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { generateId } from '../utils/id.js'
import { DEFAULT_CATEGORIES } from '../utils/constants.js'

const STORAGE_PREFIX = 'tailandia:'

const AppDataContext = createContext(null)

export function AppDataProvider({ children }) {
  const [purchases, setPurchases] = useLocalStorage(`${STORAGE_PREFIX}purchases`, [])
  const [categories, setCategories] = useLocalStorage(`${STORAGE_PREFIX}categories`, DEFAULT_CATEGORIES)
  const [budgetTotal, setBudgetTotal] = useLocalStorage(`${STORAGE_PREFIX}budgetTotal`, 0)
  const [defaultSplitArthur, setDefaultSplitArthur] = useLocalStorage(`${STORAGE_PREFIX}defaultSplitArthur`, 50)

  const [savingsGoal, setSavingsGoal] = useLocalStorage(`${STORAGE_PREFIX}savingsGoal`, 0)
  const [savingsInitial, setSavingsInitial] = useLocalStorage(`${STORAGE_PREFIX}savingsInitial`, 0)
  const [savingsEntries, setSavingsEntries] = useLocalStorage(`${STORAGE_PREFIX}savingsEntries`, [])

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
      let added = trimmed
      setCategories((prev) => {
        const exists = prev.some((c) => c.toLowerCase() === trimmed.toLowerCase())
        if (exists) {
          added = prev.find((c) => c.toLowerCase() === trimmed.toLowerCase())
          return prev
        }
        return [...prev, trimmed]
      })
      return added
    },
    [setCategories],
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
