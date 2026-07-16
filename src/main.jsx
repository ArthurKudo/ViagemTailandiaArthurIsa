import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { AppDataProvider } from './context/AppDataContext.jsx'
import { migrateLocalStorageToFirebase } from './utils/migrateLocalStorage.js'
import './index.css'

async function start() {
  // Migração única dos dados antigos do localStorage pro Firebase, com teto de 5s
  // pra não travar a abertura do app se a conexão estiver lenta (nesse caso a
  // migração tenta de novo na próxima abertura).
  await Promise.race([
    migrateLocalStorageToFirebase(),
    new Promise((resolve) => setTimeout(resolve, 5000)),
  ])

  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <AppDataProvider>
        <App />
      </AppDataProvider>
    </React.StrictMode>,
  )
}

start()
