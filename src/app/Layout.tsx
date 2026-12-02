import { Fish, Map as MapIcon, Plus, type LucideIcon } from 'lucide-react'
import { NavLink, Outlet } from 'react-router'

interface Tab {
  to: string
  label: string
  icon: LucideIcon
}

const logTab: Tab = { to: '/', label: 'Log', icon: Fish }
const mapTab: Tab = { to: '/map', label: 'Map', icon: MapIcon }

function TabLink({ to, label, icon: Icon }: Tab) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      className={({ isActive }) =>
        `flex min-h-14 flex-col items-center justify-center gap-1 text-xs font-medium transition-colors ${
          isActive
            ? 'text-lure-500 dark:text-lure-400'
            : 'text-loch-600 hover:text-loch-800 dark:text-loch-200 dark:hover:text-sand-50'
        }`
      }
    >
      {({ isActive }) => (
        <>
          <span
            className={`flex h-8 w-16 items-center justify-center rounded-full transition-colors ${
              isActive ? 'bg-loch-100 dark:bg-loch-800' : ''
            }`}
          >
            <Icon aria-hidden className="size-6" />
          </span>
          {label}
        </>
      )}
    </NavLink>
  )
}

/**
 * App shell. Bottom navigation on phones, a side rail from the md breakpoint up.
 * The add button sits in the middle so it is always under the thumb.
 */
export default function Layout() {
  return (
    <div className="min-h-dvh pr-[env(safe-area-inset-right)] pl-[env(safe-area-inset-left)] md:pl-[calc(6rem+env(safe-area-inset-left))]">
      <main className="mx-auto max-w-5xl px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[calc(8rem+env(safe-area-inset-bottom))] sm:px-6 md:pb-10 lg:px-8">
        <Outlet />
      </main>

      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-10 grid grid-cols-3 border-t border-loch-100 bg-sand-50/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:inset-y-0 md:left-0 md:right-auto md:flex md:w-[calc(6rem+env(safe-area-inset-left))] md:flex-col md:justify-center-safe md:gap-4 md:overflow-y-auto md:border-t-0 md:border-r md:py-4 md:pb-4 md:pl-[env(safe-area-inset-left)] dark:border-loch-800 dark:bg-loch-900/95"
      >
        <TabLink {...logTab} />

        <NavLink
          to="/catch/new"
          aria-label="Log a catch"
          className="mx-auto -mt-6 flex size-16 items-center justify-center rounded-full bg-lure-500 text-white shadow-lg shadow-lure-500/30 transition-transform hover:bg-lure-600 active:scale-95 md:order-first md:mt-0 md:shrink-0"
        >
          <Plus aria-hidden className="size-8" strokeWidth={2.5} />
        </NavLink>

        <TabLink {...mapTab} />
      </nav>
    </div>
  )
}
