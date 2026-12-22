import React from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import TierList from './pages/TierList'
import CodesPage from './pages/Codes'
import Characters from './pages/Characters'
import Beginner from './pages/Beginner'
import About from './pages/About'
import './index.css'
// All routes are registered here AND in public/sitemap.xml + pagePreviews below,
// so every route is reachable and indexable from day one.
export const pagePreviews = ['/', '/tier-list', '/codes', '/characters', '/guides/beginner', '/about']
const router = createBrowserRouter([{ path: '/', element: <Layout />, children: [
  { index: true, element: <Home /> },
  { path: 'tier-list', element: <TierList /> },
  { path: 'codes', element: <CodesPage /> },
  { path: 'characters', element: <Characters /> },
  { path: 'guides/beginner', element: <Beginner /> },
  { path: 'about', element: <About /> },
]}])
createRoot(document.getElementById('root')!).render(<React.StrictMode><RouterProvider router={router} /></React.StrictMode>)
