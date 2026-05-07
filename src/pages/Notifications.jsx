import { useState } from 'react'
import { Helmet } from 'react-helmet'
import { Link } from 'react-router-dom'
import { 
  ChevronRight, 
  FileIcon, 
  BellIcon, 
  CalendarIcon, 
  GridIcon, 
  BuildingIcon,
  ChevronLeft
} from '../components/DashboardIcons.jsx'
import HomeNavbar from '../components/HomeNavbar.jsx'
import HomeTopbar from '../components/HomeTopbar.jsx'

const notificationsData = [
  {
    category: 'Important Updates',
    items: [
      { title: 'System Upgrade: V3 Portal Maintenance', date: '06 May 2026', desc: 'The MCA portal will undergo scheduled maintenance to enhance processing speeds for incorporation forms.', tag: 'SYSTEM' },
      { title: 'New CSR Reporting Guidelines released', date: '04 May 2026', desc: 'All listed companies are required to submit their CSR spending reports by the end of the quarter.', tag: 'COMPLIANCE' },
      { title: 'Extension of AGM timelines for FY 2025-26', date: '01 May 2026', desc: 'MCA has granted a 2-month extension for companies unable to hold AGMs due to regional disturbances.', tag: 'POLICY' },
    ]
  },
  {
    category: "What's New",
    items: [
      { title: 'Launch of AI Compliance Assistant', date: '05 May 2026', desc: 'A new AI-driven tool to help stakeholders identify common errors in SPICe+ forms.', tag: 'NEW FEATURE' },
      { title: 'Integrated PAN/TAN application process', date: '02 May 2026', desc: 'Direct integration with CBDT for faster issuance of tax identification numbers.', tag: 'SERVICE' },
    ]
  },
  {
    category: 'Notices',
    items: [
      { title: 'Public Notice: Strike-off of Shell Companies', date: '28 Apr 2026', desc: 'Over 12,000 companies identified for potential strike-off due to non-compliance.', tag: 'LEGAL' },
      { title: 'Notice to Directors: DIR-3 KYC mandatory', date: '25 Apr 2026', desc: 'Final call for directors to update their KYC details for the current financial year.', tag: 'MANDATORY' },
    ]
  }
]

const Notifications = () => {
  const [activeFilter, setActiveFilter] = useState('All')
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const filteredData = activeFilter === 'All' 
    ? notificationsData 
    : notificationsData.filter(d => d.category === activeFilter)

  return (
    <>
      <Helmet>
        <title>Notifications & Updates - MCA Saral</title>
      </Helmet>

      <div className="min-h-screen bg-mca-panel font-sans text-mca-ink">
        <HomeNavbar 
          active="home" 
          isOpen={isMenuOpen} 
          onClose={() => setIsMenuOpen(false)} 
        />
        <HomeTopbar onMenuClick={() => setIsMenuOpen(true)} />

        <main className="pt-[68px] lg:ml-[272px]">
          <div className="mx-auto max-w-[1000px] px-4 py-8 sm:px-7">
            <div className="mb-8 flex items-center gap-3">
              <Link to="/" className="grid size-10 place-items-center rounded-xl bg-white border border-gray-200 text-gray-500 hover:text-mca-blue hover:border-mca-blue transition-all">
                <ChevronLeft size={20} />
              </Link>
              <div>
                <h1 className="m-0 font-display text-3xl font-bold text-mca-ink">Notifications & Updates</h1>
                <p className="mt-1 text-sm text-mca-muted font-medium">Stay informed with the latest from the Ministry of Corporate Affairs</p>
              </div>
            </div>

            <div className="mb-8 flex gap-2 overflow-x-auto pb-2 scrollbar-none">
              {['All', 'Important Updates', "What's New", 'Notices', 'Circulars'].map(filter => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-bold transition-all shadow-sm ${
                    activeFilter === filter 
                      ? 'bg-mca-blue text-white' 
                      : 'bg-white text-gray-600 border border-gray-200 hover:border-mca-blue/30'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="space-y-10">
              {filteredData.map((section, idx) => (
                <section key={idx}>
                  <div className="mb-5 flex items-center gap-3">
                    <div className="h-5 w-1 rounded-full bg-mca-blue" />
                    <h2 className="m-0 text-xl font-bold text-mca-ink">{section.category}</h2>
                  </div>
                  <div className="grid gap-4">
                    {section.items.map((item, itemIdx) => (
                      <div key={itemIdx} className="group relative rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:border-mca-blue/30 hover:shadow-md">
                        <div className="mb-3 flex items-start justify-between">
                          <span className="rounded-lg bg-mca-blue/5 px-2.5 py-1 text-[10px] font-bold tracking-wider text-mca-blue uppercase">
                            {item.tag}
                          </span>
                          <span className="text-xs font-semibold text-gray-400">{item.date}</span>
                        </div>
                        <h3 className="m-0 text-lg font-bold text-mca-ink group-hover:text-mca-blue transition-colors">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-mca-muted">
                          {item.desc}
                        </p>
                        <button className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-mca-blue uppercase tracking-widest hover:gap-2 transition-all">
                          Read Full Details <ChevronRight size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </main>
      </div>
    </>
  )
}

export default Notifications
