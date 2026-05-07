import { useState } from 'react'
import { Helmet } from 'react-helmet'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

import {
  AlertIcon,
  BellIcon,
  BuildingIcon,
  CalendarIcon,
  CheckCircleIcon,
  ChevronLeft,
  ChevronRight,
  FileIcon,
  GridIcon,
  PlusIcon,
  SparkleIcon,
  TrendUpIcon,
} from '../components/DashboardIcons.jsx'
import HomeNavbar from '../components/HomeNavbar.jsx'
import HomeTopbar from '../components/HomeTopbar.jsx'
import AIChatbot from '../components/AIChatbot.jsx'
import homeBannerImage from '../assets/ministry-of-corporate-affairs home banner.png'
import nirmalaMinisterImage from '../assets/Nirmala_Sitharaman image.jpg'
import harshMinisterImage from '../assets/harsh_malhotra.png'
import ministerServiceImage from '../assets/ministry-of-corporate-affairs-service.jpg'

const nationalStats = [
  { value: '20,81,428', label: 'Active Companies', sub: '(As of 31 Mar 2026)' },
  { value: '4,77,194', label: 'Active LLPs', sub: '(As of 31 Mar 2026)' },
  { value: '57,239', label: 'Approved DINs', sub: "(Mar '2026)" },
  { value: '22,320', label: 'Company Incorporation', sub: "(Mar '2026)" },
  { value: '9,489', label: 'LLP Incorporation', sub: "(Mar '2026)" },
  { value: '1,031', label: 'Companies Strike-off', sub: "(Mar '2026)" },
]

const notifTabs = [
  { label: 'Important Updates', icon: <FileIcon size={18} /> },
  { label: "What's New", icon: <BellIcon size={18} /> },
  { label: 'Notices', icon: <FileIcon size={18} /> },
  { label: 'Circulars', icon: <CalendarIcon size={18} /> },
  { label: 'Recent Reports', icon: <GridIcon size={18} /> },
  { label: 'Quotations & Tenders', icon: <BuildingIcon size={18} /> },
]

const notificationsData = {
  0: [
    'Stakeholders are informed that MCA portal will not be available from 15th February 2026 due to system upgrades.',
    'New guidelines for reporting CSR activities in Form AOC-4 CSR have been released. Mandatory filing by 30th April.',
    'XBRL filing for financial statements is now mandatory for companies with paid-up capital of Rs. 5 crore or more.',
    'Fast-track incorporation process now reduces approval time to 24 hours for Private Limited Companies.',
    'Updated PAN/TAN integration is now live on the SPICe+ form.',
  ],
  1: [
    'Introduction of AI-driven compliance checking for Form INC-22A.',
    'Revised fee structure for delayed filings effective from 1st April 2026.',
    'Launch of MCA Saral Mobile App for tracking application status on the go.',
    'New dashboard features for easier management of multiple company filings.',
  ],
  2: [
    'Notice of Strike-off for 500+ non-compliant companies in Mumbai region.',
    'Public notice regarding unauthorized consultants claiming to represent MCA.',
    'Notice for Mandatory KYC of Directors (DIR-3 KYC) for the year 2025-26.',
  ],
  3: [
    'Circular No. 05/2026: Extension of time for filing AOC-4 without late fees.',
    'Circular No. 04/2026: Clarification on holding AGMs through video conferencing.',
    'Circular No. 03/2026: Relaxation of residency requirements for directors.',
  ],
  4: [
    'Monthly Information Bulletin on Corporate Sector - March 2026.',
    'Annual Report on the working of the Companies Act, 2013 for the year 2024-25.',
    'Statistical Report on LLP Incorporations in Southern India.',
  ],
  5: [
    'Quotation for maintenance of server infrastructure at New Delhi Data Center.',
    'Tender for providing helpdesk services for MCA V3 portal.',
    'Public Auction notice for disposed office equipment at ROC Bangalore.',
  ]
}

const infoCorner = [
  { label: 'Ease of doing business', icon: 'EB', to: '/mca-services' },
  { label: 'Employees Corner', icon: 'EC', to: '/about-mca' },
  { label: 'Mediation & Conciliation Panel', icon: 'MC', to: '/acts-and-rules' },
  { label: 'Annual Reports', icon: 'AR', to: '/about-mca' },
  { label: 'Parliament Questions & Assurances', icon: 'PQ', to: '/about-mca' },
  { label: 'Corporate Seva Kendra', icon: 'CS', to: '/help-and-faqs' },
  { label: 'XBRL V3', icon: 'X3', to: '/mca-services' },
  { label: 'Investor Education', icon: 'IE', to: '/help-and-faqs' },
]

const latestUpdates = [
  {
    tag: 'POLICY UPDATE',
    tagClass: 'bg-[#e6f1fb] text-mca-blue',
    title: 'Amendment to Section 135 (CSR Policy) 2024',
    desc: 'New guidelines for reporting CSR activities in Form AOC-4 CSR have been released by the ministry.',
    time: '2 hours ago',
    icon: <SparkleIcon />,
    iconClass: 'bg-[#e6f1fb] text-mca-blue',
  },
  {
    tag: 'SYSTEM ALERT',
    tagClass: 'bg-[#faeeda] text-[#854f0b]',
    title: 'Scheduled Maintenance: V3 Portal',
    desc: 'The V3 filing portal will be down for scheduled maintenance on Sunday from 00:00 to 06:00 IST.',
    time: '5 hours ago',
    icon: <AlertIcon />,
    iconClass: 'bg-[#faeeda] text-[#854f0b]',
  },
  {
    tag: 'STATUS UPDATE',
    tagClass: 'bg-[#eaf3de] text-[#3b6d11]',
    title: 'Company Registration Approved: TechFlow Sol.',
    desc: 'Your application for TechFlow Solutions Private Limited has been approved. DINs generated.',
    time: 'Yesterday',
    icon: <CheckCircleIcon />,
    iconClass: 'bg-[#eaf3de] text-[#3b6d11]',
  },
]

const resources = [
  { label: 'Filing Guidebooks', sub: 'Comprehensive PDF manuals' },
  { label: 'Helpline Center', sub: '24/7 technical assistance' },
  { label: 'Video Tutorials', sub: 'Step-by-step video guides' },
]

const SectionTitle = ({ children }) => (
  <div className="mb-5 flex items-center gap-2.5">
    <div className="h-6 w-1 rounded-sm bg-[#e07b39]" />
    <h2 className="m-0 font-display text-2xl font-semibold text-mca-ink">{children}</h2>
  </div>
)

const HomeHeroBanner = () => (
  <section
    className="mb-7 overflow-hidden rounded-xl border border-mca-blue/20 bg-mca-blue shadow-[0_10px_28px_rgba(0,63,130,0.18)]"
    style={{
      backgroundImage: `url("${homeBannerImage}")`,
      backgroundPosition: 'center',
      backgroundSize: 'cover',
    }}
  >
    <div className="aspect-[765/300] w-full" aria-label="MCA Saral banner" />
  </section>
)

const NationalStatsBanner = () => (
  <section className="mb-7 grid gap-7 rounded-xl border border-[#e3e8f0] bg-white p-7 text-mca-ink shadow-[0_8px_24px_rgba(16,24,40,0.05)] xl:grid-cols-[1fr_auto] xl:p-8">
    <div>
      <div className="mb-6 text-xs font-semibold uppercase tracking-[0.12em] text-mca-blue-dark">
        Ministry of Corporate Affairs - Live Statistics
      </div>
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3 xl:gap-x-10">
        {nationalStats.map((stat, index) => (
          <div
            className="border-[#e3e8f0] xl:border-l xl:pl-8 xl:[&:nth-child(3n+1)]:border-l-0 xl:[&:nth-child(3n+1)]:pl-0"
            key={stat.label}
          >
            <div className="font-display text-[32px] font-bold leading-tight tracking-[-0.5px] text-mca-blue-dark">
              {stat.value}
            </div>
            <div className="mt-1 text-[15px] font-semibold text-mca-ink">{stat.label}</div>
            <div className="mt-1 text-xs text-mca-muted">{stat.sub}</div>
            {index === nationalStats.length - 1 && null}
          </div>
        ))}
      </div>
      <button
        className="mt-7 rounded-lg border border-mca-blue/20 bg-[#eef6ff] px-5 py-2.5 text-sm font-semibold text-mca-blue hover:bg-[#e6f1fb]"
        type="button"
      >
        Other Key Success Indicators -&gt;
      </button>
    </div>

    <div className="grid min-w-40 gap-4 sm:grid-cols-2 xl:grid-cols-1">
      {[
        {
          name: 'Smt. Nirmala Sitharaman',
          title: "Hon'ble Corporate Affairs Minister",
          image: nirmalaMinisterImage,
          bgColor: 'bg-[#eef6ff]',
        },
        {
          name: 'Shri Harsh Malhotra',
          title: "Hon'ble Minister of State",
          image: harshMinisterImage,
          bgColor: 'bg-[#fff5e6]', // Added background color
        },
      ].map((minister) => (
        <div className="flex items-center gap-2.5" key={minister.name}>
          <img
            alt={minister.name}
            className={`size-16 shrink-0 rounded-lg border border-mca-blue/15 ${minister.bgColor} object-cover object-top shadow-sm`}
            src={minister.image}
          />
          <div>
            <div className="text-sm font-semibold text-mca-ink">{minister.name}</div>
            <div className="mt-1 text-xs leading-snug text-mca-muted">{minister.title}</div>
          </div>
        </div>
      ))}
    </div>
  </section>
)

const NotificationsSection = () => {
  const [activeTab, setActiveTab] = useState(0)

  return (
    <section className="mb-7 overflow-hidden rounded-xl border border-[#e3e8f0] bg-white shadow-[0_8px_24px_rgba(16,24,40,0.04)]">
      <div className="border-b border-[#e3e8f0] px-7 pt-6">
        <SectionTitle>Notifications & Updates</SectionTitle>
        <div className="flex gap-1 overflow-x-auto">
          {notifTabs.map((tab, index) => (
            <button
              className={`flex min-w-24 cursor-pointer flex-col items-center gap-2 rounded-t-lg border-b-2 px-4 py-3 pb-4 text-sm transition ${
                activeTab === index
                  ? 'border-mca-blue bg-[#eef6ff] font-semibold text-mca-blue'
                  : 'border-transparent text-[#53657d] hover:bg-gray-50'
              }`}
              key={tab.label}
              onClick={() => setActiveTab(index)}
              type="button"
            >
              <span className="grid size-7 place-items-center rounded-lg bg-mca-blue/10 text-mca-blue">
                {tab.icon}
              </span>
              {tab.label}
            </button>
          ))}
          <div className="ml-auto hidden items-end gap-1 pb-3.5 md:flex">
            <button className="rounded-md bg-gray-100 px-2 py-1 text-gray-500" type="button">
              <ChevronLeft />
            </button>
            <button className="rounded-md bg-gray-100 px-2 py-1 text-gray-500" type="button">
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-7">
        <div className="mb-4 rounded-xl border border-mca-blue/10 bg-mca-panel/30 px-5 py-2 shadow-inner">
          <div className="border-b border-mca-blue/5 py-3 text-sm font-bold text-mca-blue-dark flex items-center justify-between">
            <span>{notifTabs[activeTab].label}</span>
            <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-mca-blue ring-1 ring-mca-blue/10 shadow-sm">
              {notificationsData[activeTab].length} items
            </span>
          </div>
          <div className="max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
            {notificationsData[activeTab].map((update, index) => (
              <div
                className="group flex gap-3 border-b border-mca-blue/5 py-4 last:border-b-0 hover:bg-white/40 transition-colors rounded-lg px-2 -mx-2"
                key={index}
              >
                <span className="mt-1 shrink-0 text-mca-blue/40 group-hover:text-mca-blue transition-colors">
                  <FileIcon size={18} />
                </span>
                <p className="m-0 text-[13px] leading-relaxed text-[#344054] font-medium">{update}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="text-right">
          <Link
            to="/notifications"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-mca-blue hover:gap-2 transition-all no-underline"
          >
            Explore All Notifications <ChevronRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}

const InformationCorner = () => {
  const navigate = useNavigate()
  return (
    <section className="mb-7">
      <SectionTitle>Information Corner</SectionTitle>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {infoCorner.map((item) => (
          <button
            className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#e3e8f0] bg-white px-5 py-4 text-left text-sm font-semibold text-[#344054] shadow-[0_4px_18px_rgba(16,24,40,0.03)] transition hover:border-mca-blue hover:bg-[#eef6ff]"
            key={item.label}
            onClick={() => navigate(item.to)}
            type="button"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#e6f1fb] text-xs font-bold text-mca-blue">
              {item.icon}
            </span>
            {item.label}
          </button>
        ))}
      </div>
    </section>
  )
}

const StatCards = () => {
  const stats = [
    {
      label: 'TOTAL COMPANIES',
      value: '12',
      delta: '+2 this year',
      icon: <BuildingIcon />,
      iconClass: 'bg-[#e6f1fb] text-mca-blue',
      deltaClass: 'text-[#3b6d11]',
      deltaIcon: <TrendUpIcon />,
    },
    {
      label: 'PENDING FILINGS',
      value: '03',
      delta: 'Due in 4 days',
      icon: <FileIcon />,
      iconClass: 'bg-[#fcebeb] text-[#a32d2d]',
      deltaClass: 'text-[#a32d2d]',
      deltaIcon: <span className="text-xs">!</span>,
    },
    {
      label: 'APPROVED (2024)',
      value: '48',
      delta: '98% compliance rate',
      icon: <CheckCircleIcon />,
      iconClass: 'bg-[#eaf3de] text-[#3b6d11]',
      deltaClass: 'text-[#3b6d11]',
      deltaIcon: <span className="text-xs">OK</span>,
    },
  ]

  return (
    <section className="mb-8 grid gap-6 lg:grid-cols-3">
      {stats.map((stat) => (
        <button 
          key={stat.label}
          onClick={() => navigate('/my-applications')}
          className="flex items-center text-left w-full cursor-pointer hover:border-mca-blue hover:shadow-lg transition-all gap-6 rounded-xl border border-[#e3e8f0] bg-white px-7 py-7 shadow-[0_8px_24px_rgba(16,24,40,0.05)]"
        >
          <div className={`grid size-14 shrink-0 place-items-center rounded-full ${stat.iconClass}`}>
            {stat.icon}
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.08em] text-[#344054]">
              {stat.label}
            </div>
            <div className="mt-2 font-display text-[34px] font-bold leading-none text-mca-ink">
              {stat.value}
            </div>
            <div className={`mt-2 flex items-center gap-1.5 text-xs font-semibold ${stat.deltaClass}`}>
              {stat.deltaIcon}
              <span>{stat.delta}</span>
            </div>
          </div>
        </button>
      ))}
    </section>
  )
}

const UpdatesAndResources = () => (
  <section className="mb-8 grid gap-6 xl:grid-cols-[1fr_330px]">
    <div className="rounded-xl border border-[#e3e8f0] bg-white px-7 py-6 shadow-[0_8px_24px_rgba(16,24,40,0.05)]">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="m-0 font-display text-2xl font-semibold text-mca-ink">
          Latest Updates
        </h3>
        <Link to="/notifications" className="text-base font-medium text-mca-blue-dark no-underline hover:underline">
          View all updates
        </Link>
      </div>

      <div>
        {latestUpdates.map((update) => (
          <div className="flex gap-5 border-b border-gray-100 py-5 last:border-b-0" key={update.title}>
            <div className={`grid size-12 shrink-0 place-items-center rounded-xl ${update.iconClass}`}>
              {update.icon}
            </div>
            <div className="flex-1">
              <div className="mb-2 flex items-start justify-between gap-4">
                <span className={`rounded-full px-3 py-1 text-[10px] font-bold tracking-[0.08em] ${update.tagClass}`}>
                  {update.tag}
                </span>
                <span className="text-xs text-[#8a98aa]">{update.time}</span>
              </div>
              <div className="mb-2 text-base font-medium text-mca-ink">{update.title}</div>
              <div className="text-sm leading-6 text-[#53657d]">{update.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="flex flex-col gap-3">
      <div className="rounded-xl border border-[#e3e8f0] bg-white px-6 pb-3 pt-6 shadow-[0_8px_24px_rgba(16,24,40,0.05)]">
        <h3 className="m-0 mb-5 font-display text-2xl font-semibold text-mca-ink">
          Resources
        </h3>
        {resources.map((resource) => (
          <button
            className="flex w-full cursor-pointer items-center justify-between border-b border-gray-100 py-5 text-left last:border-b-0"
            key={resource.label}
            type="button"
          >
            <span className="flex items-center gap-2.5">
              <span className="grid size-11 place-items-center rounded-full bg-[#d9e9ff] text-mca-blue">
                <FileIcon />
              </span>
              <span>
                <span className="block text-base font-semibold text-mca-ink">{resource.label}</span>
                <span className="mt-1 block text-xs text-[#8a98aa]">{resource.sub}</span>
              </span>
            </span>
            <ChevronRight />
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-[#c7daf4] bg-[#f3f7ff] px-6 py-6">
        <div className="flex items-start justify-between">
          <div>
            <div className="mb-2 font-display text-lg font-semibold text-mca-blue-dark">
              Need direct help?
            </div>
            <div className="text-sm leading-6 text-[#53657d]">
              Our AI assistant can help you with common filing queries and document checks instantly.
            </div>
          </div>
          <div className="ml-3 grid size-12 shrink-0 place-items-center rounded-full bg-mca-blue text-white shadow-sm">
            <PlusIcon />
          </div>
        </div>
        <button
          className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#b5d4f4] bg-white p-3 text-base font-medium text-mca-blue-dark"
          type="button"
        >
          <SparkleIcon /> Open AI Chat
        </button>
      </div>
    </div>
  </section>
)

const Home = () => {
  const [activeNav, setActiveNav] = useState('home')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { isLoggedIn } = useAuth()

  return (
    <>
      <Helmet>
        <title>MCA Saral Home</title>
        <meta property="og:title" content="MCA Saral Home" />
      </Helmet>

      <div className="min-h-screen bg-mca-panel font-sans text-mca-ink">
        <HomeNavbar 
          active={activeNav} 
          onNavigate={setActiveNav} 
          isOpen={isMenuOpen} 
          onClose={() => setIsMenuOpen(false)} 
        />
        <HomeTopbar onMenuClick={() => setIsMenuOpen(true)} />

        <main className="pt-[68px] lg:ml-[272px]">
          <div className="px-4 py-8 sm:px-7">
            <HomeHeroBanner />
            {isLoggedIn && <NationalStatsBanner />}
            <NotificationsSection />
            {isLoggedIn && <InformationCorner />}
            {isLoggedIn && <StatCards />}
            <UpdatesAndResources />
          </div>
        </main>
        <AIChatbot />
      </div>
    </>
  )
}

export default Home
