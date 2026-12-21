import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import { pages, home } from './data/pages.js'
import '@fontsource-variable/manrope'
import './index.css'

const root = document.getElementById('root')
const page = pages.find(p => '/' + p.slug === location.pathname) ?? home
const app = <App page={page} />
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
