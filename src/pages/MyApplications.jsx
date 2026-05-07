import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet'
import { useAuth } from '../context/AuthContext.jsx'

import {
  CheckCircleIcon,
  ChevronRight,
  FileIcon,
  PlusIcon,
} from '../components/DashboardIcons.jsx'
import HomeNavbar from '../components/HomeNavbar.jsx'
import HomeTopbar from '../components/HomeTopbar.jsx'

const applications = [
  {
    name: 'Techsolve Ventures Private Limited',
    form: 'INC-32 (SPICe+)',
    status: 'Draft',
    statusClass: 'bg-[#faeeda] text-[#854f0b]',
    updated: 'Saved today',
  },
  {
    name: 'North Peak Analytics LLP',
    form: 'FiLLiP',
    status: 'In Review',
    statusClass: 'bg-[#e6f1fb] text-mca-blue',
    updated: 'Submitted yesterday',
  },
  {
    name: 'Apex Ventures Limited',
    form: 'MGT-7',
    status: 'Approved',
    statusClass: 'bg-[#eaf3de] text-[#3b6d11]',
    updated: 'Approved on 24 Apr 2026',
  },
]

const MyApplications = () => {
  const { isLoggedIn } = useAuth()
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  if (!isLoggedIn) {
    return (
      <>
        <Helmet><title>Login Required - MCA Saral</title></Helmet>
        <div className="min-h-screen bg-mca-panel font-sans text-mca-ink">
          <HomeNavbar 
            active="applications" 
            isOpen={isMenuOpen} 
            onClose={() => setIsMenuOpen(false)} 
          />
          <HomeTopbar onMenuClick={() => setIsMenuOpen(true)} />
          <main className="pt-[68px] lg:ml-[272px] flex items-center justify-center h-[calc(100vh-68px)]">
            <div className="text-center bg-white p-10 rounded-2xl border border-gray-200 shadow-sm max-w-md mx-4">
              <div className="size-20 bg-mca-blue/10 text-mca-blue rounded-full grid place-items-center mx-auto mb-6">
                <FileIcon size={40} />
              </div>
              <h2 className="text-2xl font-bold text-mca-ink mb-3">Sign in Required</h2>
              <p className="text-mca-muted mb-8">Please login to access your applications and track your filing status.</p>
              <Link to="/login" className="inline-flex h-12 items-center justify-center rounded-lg bg-mca-blue px-10 text-base font-bold text-white shadow-md hover:bg-mca-blue-dark transition-all">
                Sign In Now
              </Link>
            </div>
          </main>
        </div>
      </>
    )
  }

  return (
    <>
      <Helmet>
        <title>My Applications - MCA Saral</title>
      </Helmet>

      <div className="min-h-screen bg-mca-panel font-sans text-mca-ink">
        <HomeNavbar 
          active="applications" 
          isOpen={isMenuOpen} 
          onClose={() => setIsMenuOpen(false)} 
        />
        <HomeTopbar onMenuClick={() => setIsMenuOpen(true)} />

        <main className="pt-[68px] lg:ml-[272px]">
          <div className="mx-auto max-w-[1180px] px-4 py-8 sm:px-7">
            <div className="mb-6 text-xs font-semibold uppercase tracking-[0.08em] text-[#8a98aa]">
              MCA Saral - Applications
            </div>

            <section className="mb-7 flex flex-col justify-between gap-5 rounded-xl border border-[#e3e8f0] bg-white p-8 shadow-[0_8px_24px_rgba(16,24,40,0.05)] md:flex-row md:items-center">
              <div>
                <h1 className="m-0 font-display text-[34px] font-bold text-mca-blue-dark">
                  My Applications
                </h1>
                <p className="mt-3 max-w-2xl text-base leading-7 text-mca-muted">
                  Track your MCA filings, continue draft applications, and begin a new
                  company incorporation application.
                </p>
              </div>

              <Link
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-mca-blue px-6 text-base font-semibold text-white no-underline shadow-sm hover:bg-mca-blue-dark"
                to="/register-company"
              >
                <PlusIcon /> New Application
              </Link>
            </section>

            <section className="rounded-xl border border-[#e3e8f0] bg-white p-6 shadow-[0_8px_24px_rgba(16,24,40,0.05)]">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="m-0 font-display text-2xl font-semibold text-mca-ink">
                  Recent Applications
                </h2>
                <span className="text-sm font-medium text-mca-muted">
                  {applications.length} records
                </span>
              </div>

              <div className="space-y-3">
                {applications.map((application) => (
                  <div
                    className="flex flex-col gap-4 rounded-xl border border-[#e3e8f0] bg-[#f8fbff] p-5 md:flex-row md:items-center md:justify-between"
                    key={application.name}
                  >
                    <div className="flex items-center gap-4">
                      <span className="grid size-12 place-items-center rounded-full bg-[#d9e9ff] text-mca-blue">
                        {application.status === 'Approved' ? <CheckCircleIcon /> : <FileIcon />}
                      </span>
                      <div>
                        <div className="text-base font-semibold text-mca-ink">
                          {application.name}
                        </div>
                        <div className="mt-1 text-sm text-mca-muted">
                          {application.form} - {application.updated}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.08em] ${application.statusClass}`}
                      >
                        {application.status}
                      </span>
                      <button
                        className="inline-flex items-center gap-1 text-sm font-semibold text-mca-blue-dark"
                        type="button"
                      >
                        View Details <ChevronRight />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </main>
      </div>
    </>
  )
}

export default MyApplications
