import { createBrowserRouter } from 'react-router'
import CatchEditPage from '../pages/CatchEditPage'
import CatchNewPage from '../pages/CatchNewPage'
import LogPage from '../pages/LogPage'
import MapPage from '../pages/MapPage'
import MorePage from '../pages/MorePage'
import StatsPage from '../pages/StatsPage'
import Layout from './Layout'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <LogPage /> },
      { path: 'map', element: <MapPage /> },
      { path: 'catch/new', element: <CatchNewPage /> },
      { path: 'catch/:id/edit', element: <CatchEditPage /> },
      { path: 'stats', element: <StatsPage /> },
      { path: 'more', element: <MorePage /> },
    ],
  },
])
