import { useState } from 'react'
import { Helmet } from 'react-helmet'

import { ChevronRight, FileIcon } from '../components/DashboardIcons.jsx'
import HomeNavbar from '../components/HomeNavbar.jsx'
import HomeTopbar from '../components/HomeTopbar.jsx'

const sectionContent = {
  about: {
    title: 'About MCA',
    eyebrow: 'Ministry Overview',
    description:
      'The Ministry of Corporate Affairs (MCA) is primarily concerned with the administration of the Companies Act 2013, the Companies Act 1956, the Limited Liability Partnership Act, 2008 & other allied Acts and rules & regulations framed there-under mainly for regulating the functioning of the corporate sector in accordance with law.',
    cards: [
      { title: 'MCA Vision', desc: 'To facilitate a transparent and efficient corporate environment in India.' },
      { title: 'Corporate Governance', desc: 'Promoting ethical practices and accountability in corporate management.' },
      { title: 'Digital India Initiatives', desc: 'Modernizing MCA services through the V3 portal and AI-driven automation.' },
      { title: 'Organizational Structure', desc: 'Details of the Ministry, Regional Directors, and Registrars of Companies.' },
      { title: 'Attached Offices', desc: 'Learn about SFIO, CCI, and other bodies under the Ministry.' }
    ],
  },
  acts: {
    title: 'Acts and Rules',
    eyebrow: 'Legal Framework',
    description:
      'Explore the legal framework governing companies and LLPs in India. Access full texts, amendments, and notifications in a searchable format.',
    cards: [
      { title: 'Companies Act, 2013', desc: 'The primary legislation regulating company incorporation and operations.' },
      { title: 'LLP Act and Rules', desc: 'Legal guidelines for the formation and management of LLPs.' },
      { title: 'Notifications and Circulars', desc: 'Recent legal updates and clarifications from the Ministry.' },
      { title: 'Insolvency and Bankruptcy', desc: 'Codes and rules related to corporate insolvency resolution.' },
      { title: 'Competition Act', desc: 'Regulations to prevent practices having adverse effect on competition.' }
    ],
  },
  services: {
    title: 'MCA Services',
    eyebrow: 'Service Directory',
    description:
      'Our digital services provide a seamless experience for company incorporation, statutory filings, and accessing public records.',
    cards: [
      { title: 'Company Incorporation', desc: 'Register your company using the SPICe+ integrated web form.' },
      { title: 'Annual Filings', desc: 'Submit AOC-4, MGT-7 and other annual compliance documents.' },
      { title: 'DIN Services', desc: 'Apply for or update Director Identification Number details.' },
      { title: 'Master Data Search', desc: 'View public records and master data of any registered company.' },
      { title: 'E-Filing Support', desc: 'Troubleshoot common filing errors and document validation issues.' }
    ],
  },
  help: {
    title: 'Help and FAQs',
    eyebrow: 'Support Center',
    description:
      'Need assistance? Browse our extensive knowledge base or reach out to our dedicated support team for help with the MCA portal.',
    cards: [
      { title: 'Filing Help', desc: 'Step-by-step guides for all major statutory forms.' },
      { title: 'Payment FAQs', desc: 'Help with fee payments, challans, and refund requests.' },
      { title: 'Technical Support', desc: 'Resolution for login issues and browser compatibility.' },
      { title: 'Video Tutorials', desc: 'Watch detailed walkthroughs of common portal tasks.' },
      { title: 'Glossary of Terms', desc: 'Understand the technical and legal jargon used in MCA filings.' }
    ],
  },
  contact: {
    title: 'Contact Us',
    eyebrow: 'Get Assistance',
    description:
      'We are here to help. Reach out to the MCA helpdesk or visit our regional offices for specialized assistance.',
    cards: [
      { title: 'MCA Helpdesk', desc: 'Call us at 0124-4832500 for general queries.' },
      { title: 'Regional Offices', desc: 'Find contact details for RDs across India.' },
      { title: 'Service Requests', desc: 'Raise a ticket for specific technical or filing issues.' },
      { title: 'Feedback Center', desc: 'Share your suggestions to help us improve MCA Saral.' },
      { title: 'Official Addresses', desc: 'Registered addresses of the Ministry and its departments.' }
    ],
  },
}

const PortalSection = ({ section }) => {
  const content = sectionContent[section]
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  if (!content) return <div>Section not found</div>

  return (
    <>
      <Helmet>
        <title>{content.title} - MCA Saral</title>
      </Helmet>

      <div className="min-h-screen bg-mca-panel font-sans text-mca-ink">
        <HomeNavbar 
          active={section} 
          isOpen={isMenuOpen} 
          onClose={() => setIsMenuOpen(false)} 
        />
        <HomeTopbar onMenuClick={() => setIsMenuOpen(true)} />

        <main className="pt-[68px] lg:ml-[272px]">
          <div className="mx-auto max-w-[1180px] px-4 py-8 sm:px-7">
            <div className="mb-6 text-xs font-semibold uppercase tracking-[0.08em] text-[#8a98aa]">
              MCA Saral - {content.eyebrow}
            </div>

            <section className="rounded-xl border border-[#e3e8f0] bg-white p-8 shadow-[0_8px_24px_rgba(16,24,40,0.05)]">
              <h1 className="m-0 font-display text-[34px] font-bold text-mca-blue-dark">
                {content.title}
              </h1>
              <p className="mt-3 max-w-3xl text-base leading-7 text-mca-muted">
                {content.description}
              </p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {content.cards.map((card) => (
                  <button
                    className="group flex flex-col justify-between rounded-xl border border-[#e3e8f0] bg-white p-6 text-left transition-all hover:border-mca-blue hover:shadow-[0_8px_30px_rgba(11,92,173,0.08)]"
                    key={card.title}
                    type="button"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <span className="grid size-11 place-items-center rounded-xl bg-mca-blue/5 text-mca-blue transition-colors group-hover:bg-mca-blue group-hover:text-white">
                        <FileIcon size={20} />
                      </span>
                      <ChevronRight className="text-gray-300 group-hover:text-mca-blue transition-colors" size={20} />
                    </div>
                    <div>
                      <h3 className="m-0 text-lg font-bold text-mca-ink group-hover:text-mca-blue transition-colors">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-mca-muted">
                        {card.desc}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          </div>
        </main>
      </div>
    </>
  )
}

export default PortalSection
