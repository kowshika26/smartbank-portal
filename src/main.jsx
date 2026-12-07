/**
 * FILE PURPOSE:
 * Serves as the starting entry point for the entire SmartBank web application.
 * It loads the global visual stylesheets, finds the empty "root" container in
 * index.html, and renders the main App component inside React's StrictMode
 * safety wrapper.
 */

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Load global typography, color tokens, and layout styling rules for the entire portal
import './index.css'
import './App.css'

// Import the top-level App component that handles login sessions and page routing
import App from './App.jsx'

// Locate the <div id="root"> element in index.html and mount the React app inside it
createRoot(document.getElementById('root')).render(
  // StrictMode runs extra development checks to catch potential bugs early (no effect in production)
  <StrictMode>
    <App />
  </StrictMode>,
)