import { ChartColumn, Ellipsis, Fish, Map as MapIcon, Plus, type LucideIcon } from 'lucide-react'
import { NavLink, Outlet } from 'react-router'

interface Tab {
  to: string
  label: string
  icon: LucideIcon
}

const leftTabs: Tab[] = [
  { to: '/', label: 'Log', icon: Fish },
  { to: '/map', label: 'Map', icon: MapIcon },
]

const rightTabs: Tab[] = [
  { to: '/stats', label: 'Stats', icon: ChartColumn },
  { to: '/more', label: 'More', icon: Ellipsis },
]

function TabLink({ to, label, icon: Icon }: Tab) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      className={({ isActive }) =>
        `flex min-h-12 flex-col items-center justify-center gap-1 text-xs font-medium transition-colors ${
          isActive
            ? 'text-lure-500'
            : 'text-loch-600 hover:text-loch-800 dark:text-loch-200 dark:hover:text-sand-50'
        }`
      }
    >
      <Icon aria-hidden className="size-6" />
      {label}
    </NavLink>
  )
}

/**
 * App shell. Bottom navigation on phones, a side rail from the md breakpoint up.
 * The add button sits in the middle so it is always under the thumb.
 */
export default function Layout() {
  return (
    <div className="min-h-dvh md:pl-24">
      <main className="mx-auto max-w-3xl px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-32 md:pb-10">
        <Outlet />
      </main>

      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-10 grid grid-cols-5 border-t border-loch-100 bg-sand-50/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:inset-y-0 md:left-0 md:right-auto md:flex md:w-24 md:flex-col md:justify-center md:gap-6 md:border-t-0 md:border-r dark:border-loch-800 dark:bg-loch-900/95"
      >
        {leftTabs.map((tab) => (
          <TabLink key={tab.to} {...tab} />
        ))}

        <NavLink
          to="/catch/new"
          aria-label="Log a catch"
          className="mx-auto -mt-6 flex size-16 items-center justify-center rounded-full bg-lure-500 text-white shadow-lg shadow-lure-500/30 transition-transform hover:bg-lure-600 active:scale-95 md:order-first md:mt-0"
        >
          <Plus aria-hidden className="size-8" strokeWidth={2.5} />
        </NavLink>

        {rightTabs.map((tab) => (
          <TabLink key={tab.to} {...tab} />
        ))}
      </nav>
    </div>
  )
}
