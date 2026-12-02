import { createBrowserRouter } from 'react-router'
import CatchEditPage from '../pages/CatchEditPage'
import CatchNewPage from '../pages/CatchNewPage'
import LogPage from '../pages/LogPage'
import Layout from './Layout'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <LogPage /> },
      { path: 'map', lazy: async () => ({ Component: (await import('../pages/MapPage')).default }) },
      { path: 'catch/new', element: <CatchNewPage /> },
      { path: 'catch/:id/edit', element: <CatchEditPage /> },
    ],
  },
])
