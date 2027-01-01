import React from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import TierList from './pages/TierList'
import CodesPage from './pages/Codes'
import Characters from './pages/Characters'
import CharacterDetail from './pages/CharacterDetail'
import MetaTeam from './pages/MetaTeam'
import Beginner from './pages/Beginner'
import LinkGuide from './pages/LinkGuide'
import About from './pages/About'
import './index.css'
// All routes are registered here AND in public/sitemap.xml + pagePreviews below,
// so every route is reachable and indexable from day one.
// Character detail pages use the route pattern '/characters/:slug' – one page
// per fighter (57 URLs); every concrete URL is listed in public/sitemap.xml.
export const pagePreviews = ['/', '/tier-list', '/codes', '/characters', '/characters/:slug', '/meta-team', '/guides/beginner', '/guides/links', '/about']
const router = createBrowserRouter([{ path: '/', element: <Layout />, children: [
  { index: true, element: <Home /> },
  { path: 'tier-list', element: <TierList /> },
  { path: 'codes', element: <CodesPage /> },
  { path: 'characters', element: <Characters /> },
  { path: 'characters/:slug', element: <CharacterDetail /> },
  { path: 'meta-team', element: <MetaTeam /> },
  { path: 'guides/beginner', element: <Beginner /> },
  { path: 'guides/links', element: <LinkGuide /> },
  { path: 'about', element: <About /> },
]}])
createRoot(document.getElementById('root')!).render(<React.StrictMode><RouterProvider router={router} /></React.StrictMode>)
