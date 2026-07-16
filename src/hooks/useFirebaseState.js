import { useCallback, useEffect, useRef, useState } from 'react'
import { onValue, ref, runTransaction, set } from 'firebase/database'
import { db } from '../firebase.js'

// Mesma assinatura de useLocalStorage ([value, setValue]), mas sincronizado em tempo
// real via Firebase Realtime Database em vez de localStorage — permite que Arthur e
// Isa vejam as mudanças um do outro em qualquer aparelho, sem precisar recarregar a página.
export function useFirebaseState(path, initialValue) {
  const [value, setValueState] = useState(initialValue)

  // Capturado por ref (não por dependência do efeito) de propósito: initialValue costuma
  // ser um literal novo a cada render (ex: `[]`), e colocá-lo como dependência faria o
  // listener reassinar a cada render — como onValue dispara imediatamente ao assinar,
  // isso viraria um loop de re-render.
  const initialValueRef = useRef(initialValue)
  initialValueRef.current = initialValue

  useEffect(() => {
    const dbRef = ref(db, path)
    const unsubscribe = onValue(dbRef, (snapshot) => {
      const data = snapshot.val()
      // Realtime Database não tem "coleção vazia" persistida — ao remover o último
      // item, o nó inteiro vira null. Sem essa coerção, purchases/savingsEntries
      // viram null e quebram qualquer .map/.filter/.reduce nas telas.
      setValueState(data === null ? initialValueRef.current : data)
    })
    return unsubscribe
  }, [path])

  const setValue = useCallback(
    (newValue) => {
      const dbRef = ref(db, path)
      if (typeof newValue === 'function') {
        runTransaction(dbRef, (current) => newValue(current === null ? initialValueRef.current : current))
      } else {
        set(dbRef, newValue)
      }
    },
    [path],
  )

  return [value, setValue]
}
