import { initializeApp } from 'firebase/app'
import { connectDatabaseEmulator, getDatabase } from 'firebase/database'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

const app = initializeApp(firebaseConfig)
export const db = getDatabase(app)

// Só usado em desenvolvimento local contra o Firebase Local Emulator Suite
// (ex: VITE_FIREBASE_EMULATOR_HOST=localhost:9000) — nunca definido em produção.
if (import.meta.env.VITE_FIREBASE_EMULATOR_HOST) {
  const [host, port] = import.meta.env.VITE_FIREBASE_EMULATOR_HOST.split(':')
  connectDatabaseEmulator(db, host, Number(port))
}
