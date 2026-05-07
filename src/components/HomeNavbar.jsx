import { Link } from 'react-router-dom'

import {
  BuildingIcon,
  CalendarIcon,
  FileIcon,
  GridIcon,
  HomeIcon,
  HelpIcon,
  PlusIcon,
  SparkleIcon,
} from './DashboardIcons.jsx'
import BrandMark from './BrandMark.jsx'

const navItems = [
  { key: 'home', label: 'Home', icon: <HomeIcon />, to: '/' },
  { key: 'about', label: 'About MCA', icon: <BuildingIcon />, to: '/about-mca' },
  { key: 'acts', label: 'Acts and Rules', icon: <FileIcon />, to: '/acts-and-rules' },
  { key: 'applications', label: 'My Applications', icon: <CalendarIcon />, to: '/my-applications' },
  { key: 'services', label: 'MCA Services', icon: <GridIcon />, to: '/mca-services' },
  { key: 'help', label: 'Help and FAQs', icon: <HelpIcon />, to: '/help-and-faqs' },
  { key: 'contact', label: 'Contact Us', icon: <SparkleIcon />, to: '/contact-us' },
]

const HomeNavbar = ({ active = 'home', onNavigate }) => {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[272px] flex-col border-r border-[#e2e8f0] bg-white lg:flex">
      <div className="px-6 pb-8 pt-8">
        <BrandMark compact />
      </div>

      <nav className="flex-1 px-4 py-4">
        {navItems.map(({ key, label, icon, to }) => {
          const isActive = active === key
          const classes = `mb-1 flex w-full cursor-pointer items-center gap-3 rounded-lg border-l-[3px] px-4 py-3 text-left text-[15px] no-underline transition ${
            isActive
              ? 'border-mca-blue bg-[#eaf3ff] font-semibold text-mca-blue-dark'
              : 'border-transparent text-[#344054] hover:bg-[#f3f7fc] hover:text-mca-blue'
          }`

          const content = (
            <>
              <span className={isActive ? 'text-mca-blue' : 'text-gray-400'}>{icon}</span>
              {label}
            </>
          )

          return to ? (
            <Link className={classes} key={key} to={to}>
              {content}
            </Link>
          ) : (
            <button
              className={classes}
              key={key}
              onClick={() => onNavigate?.(key)}
              type="button"
            >
              {content}
            </button>
          )
        })}
      </nav>

      <div className="border-t border-gray-100 px-4 py-6">
        <Link
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-mca-blue px-4 py-3 text-base font-medium text-white no-underline shadow-sm hover:bg-mca-blue-dark"
          to="/register-company"
        >
          <PlusIcon /> New Application
        </Link>
      </div>
    </aside>
  )
}

export default HomeNavbar
