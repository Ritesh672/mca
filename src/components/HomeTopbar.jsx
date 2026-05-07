import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { BellIcon, HelpIcon, SearchIcon, MenuIcon } from './DashboardIcons.jsx'

const HomeTopbar = ({ onMenuClick }) => {
  const { isLoggedIn, user, logout } = useAuth()

  return (
    <header className="fixed left-0 right-0 top-0 z-30 flex h-[68px] items-center gap-3 border-b border-[#e2e8f0] bg-white px-4 shadow-[0_1px_3px_rgba(16,24,40,0.04)] lg:left-[272px] lg:px-7">
      <button
        onClick={onMenuClick}
        className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#f3f7fc] text-mca-ink lg:hidden"
        aria-label="Open menu"
      >
        <MenuIcon />
      </button>

      <div className="flex h-11 w-full max-w-[480px] items-center gap-3 rounded-2xl bg-[#f3f7fc] px-4">
        <span className="text-[#6b7f99]">
          <SearchIcon size={18} />
        </span>
        <input
          className="w-full bg-transparent text-[15px] text-mca-ink outline-none placeholder:text-[#8392a8]"
          placeholder="Search..."
        />
      </div>

      <div className="ml-auto flex items-center gap-3 sm:gap-4">
        <button
          className="relative cursor-pointer rounded-md p-1.5 text-[#344054] hover:bg-[#f3f7fc] hover:text-mca-blue"
          type="button"
          aria-label="Notifications"
        >
          <BellIcon />
          <span className="absolute right-0 top-0 size-2 rounded-full border-2 border-white bg-[#a32d2d]" />
        </button>

        <button
          className="hidden cursor-pointer rounded-md p-1.5 text-[#344054] hover:bg-[#f3f7fc] hover:text-mca-blue sm:block"
          type="button"
          aria-label="Help"
        >
          <HelpIcon />
        </button>

        <div className="flex items-center gap-2">
          {isLoggedIn ? (
            <div className="flex items-center gap-4">
              <div className="hidden flex-col items-end sm:flex">
                <span className="text-sm font-bold text-mca-ink">{user.name}</span>
                <span className="text-[10px] font-medium text-mca-muted uppercase tracking-wider">{user.role}</span>
              </div>
              <button 
                onClick={logout}
                className="size-10 rounded-full bg-mca-blue/10 border border-mca-blue/20 flex items-center justify-center text-mca-blue font-bold hover:bg-mca-blue hover:text-white transition-all shadow-sm"
                title="Logout"
              >
                RK
              </button>
            </div>
          ) : (
            <>
              <Link
                className="rounded-lg px-4 py-2.5 text-sm font-semibold text-mca-blue-dark no-underline hover:bg-[#f0f7ff]"
                to="/login"
              >
                Login
              </Link>
              <Link
                className="rounded-lg bg-mca-blue px-4 py-2.5 text-sm font-semibold text-white no-underline shadow-sm hover:bg-mca-blue-dark"
                to="/register-company"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

export default HomeTopbar
