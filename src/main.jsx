import React from 'react'
import ReactDOM from 'react-dom/client'
import { configure } from '@mfe-orchestrator-hub/client'

import App from './App'
import './index.css'

// Va chiamata prima che qualsiasi remote venga importato: i remote sono in
// import() lazy dentro le pagine, quindi qui siamo sempre in tempo.
// Senza `environment` il backend risolve l'ambiente dal dominio dell'host.
const backendUrl = import.meta.env.VITE_MFE_BACKEND_URL
const projectId = import.meta.env.VITE_MFE_PROJECT_ID

if (backendUrl && projectId) {
  configure({
    backendUrl,
    projectId,
    environment: import.meta.env.VITE_MFE_ENVIRONMENT || undefined
  })
} else {
  console.warn(
    '[shell] VITE_MFE_BACKEND_URL / VITE_MFE_PROJECT_ID non configurati: ' +
      'le sezioni checkout e orders non riusciranno a risolvere il remote. ' +
      'Copia .env.example in .env.local e valorizzali.'
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
