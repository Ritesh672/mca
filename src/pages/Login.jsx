import React, { useState } from 'react'
import { Helmet } from 'react-helmet'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

import BrandMark from '../components/BrandMark.jsx'
import FeaturePill from '../components/FeaturePill.jsx'
import LoginField from '../components/LoginField.jsx'
import StatAvatar from '../components/StatAvatar.jsx'

const Login = () => {
  const [email, setEmail] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    login(email || 'demo@mca.gov.in')
    navigate('/')
  }

  return (
    <React.Fragment>
      <Helmet>
        <title>MCA Saral Login</title>
        <meta property="og:title" content="MCA Saral Login" />
        <link rel="canonical" href="https://mca-gxekdj.teleporthq.app/" />
        <meta property="og:url" content="https://mca-gxekdj.teleporthq.app/" />
      </Helmet>

      <main className="flex min-h-screen w-full items-center justify-center bg-[#eef2f6] lg:h-screen lg:overflow-hidden">
        <div className="grid min-h-screen w-full max-w-[1290px] bg-white lg:h-screen lg:min-h-0 lg:grid-cols-[minmax(0,704px)_minmax(420px,1fr)]">
          <section className="relative flex min-h-auto flex-col justify-between gap-12 overflow-hidden bg-[radial-gradient(circle_at_12%_10%,rgba(24,95,165,0.12),transparent_32%),linear-gradient(135deg,rgba(255,255,255,0.96),rgba(248,251,254,0.9))] p-5 lg:min-h-0 lg:gap-6 lg:p-8">
            <div
              className="absolute -left-24 -top-24 size-96 rounded-full bg-[radial-gradient(circle_at_36%_35%,rgba(255,213,79,0.8),transparent_18%),radial-gradient(circle_at_68%_58%,rgba(24,95,165,0.88),transparent_22%),linear-gradient(135deg,rgba(24,95,165,0.12),rgba(245,124,0,0.15))] blur-[1px]"
              aria-hidden="true"
            />
            <div
              className="absolute bottom-[110px] right-3 z-[1] size-[352px] rounded-full opacity-10 [background-image:linear-gradient(90deg,rgba(24,95,165,0.18)_1px,transparent_1px),linear-gradient(rgba(24,95,165,0.18)_1px,transparent_1px)] [background-size:24px_24px]"
              aria-hidden="true"
            />

            <div className="z-[2]" />

            <div className="z-[2] flex flex-col gap-4 pb-4 lg:pb-0">
              <BrandMark />

              <div className="flex w-fit items-center gap-2 rounded-full border border-[#ffd54f] bg-[#fff8e1] px-3 py-1">
                <span className="size-1.5 rounded-full bg-[#f57c00]" aria-hidden="true" />
                <span className="text-[10px] font-extrabold leading-[15px] text-[#f57c00]">
                  GOVT. OF INDIA
                </span>
              </div>

              <h1 className="mt-2 w-full max-w-xl font-display text-[40px] font-bold leading-[1.1] text-mca-ink sm:text-5xl lg:text-[52px]">
                Corporate
                <br />
                compliance, finally
                <br />
                made simple.
              </h1>

              <p className="m-0 w-full max-w-lg text-base leading-6 text-mca-muted">
                Register your company, file returns, and track compliance deadlines
                all in one place with India&apos;s most advanced regulatory portal.
              </p>

              <div className="flex w-full max-w-2xl flex-wrap content-start gap-x-3.5 gap-y-3 pt-3">
                <FeaturePill icon="I" label="Instant Registration" />
                <FeaturePill icon="A" label="Smart Compliance Alerts" />
                <FeaturePill icon="AI" label="AI Legal Assistant" />
              </div>
            </div>

            <footer className="z-[3] flex flex-col items-start gap-4 border-t border-mca-border pt-6 sm:flex-row sm:items-center">
              <div className="flex [&>*+*]:-ml-3">
                <StatAvatar tone="blue" />
                <StatAvatar tone="green" />
                <StatAvatar tone="amber" />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-base font-bold leading-6 text-mca-blue-dark">
                  Trusted by 14,00,000+ companies
                </span>
                <span className="text-base leading-6 text-mca-muted">
                  Registered under the Companies Act, 2013
                </span>
              </div>
            </footer>
          </section>

          <section className="flex items-center justify-center bg-mca-panel p-5 lg:min-h-0 lg:p-4">
            <div className="flex w-full max-w-[448px] flex-col gap-6">
              <form 
                onSubmit={handleSubmit}
                className="flex w-full flex-col gap-8 rounded-xl border border-black/10 bg-white p-6 shadow-[0_1px_4px_rgba(0,0,0,0.06)] sm:p-8"
              >
                <div className="flex flex-col items-center gap-1 text-center">
                  <h2 className="m-0 font-display text-[28px] font-bold leading-[1.3] text-mca-ink">
                    Sign in to your account
                  </h2>
                  <p className="m-0 text-base leading-6 text-mca-muted">
                    Welcome back to the Compliance Portal
                  </p>
                </div>

                <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-mca-ink">Email Address</label>
                    <input 
                      type="email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="h-11 w-full rounded-xl border border-black/10 px-4 text-sm outline-none focus:border-mca-blue"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-mca-ink">Password</label>
                    <input 
                      type="password" 
                      required
                      placeholder="********"
                      className="h-11 w-full rounded-xl border border-black/10 px-4 text-sm outline-none focus:border-mca-blue"
                    />
                  </div>

                  <button
                    className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-mca-blue font-bold text-white transition-all hover:bg-[#104e8f] active:scale-95"
                    type="submit"
                  >
                    <span>Sign In</span>
                    <span aria-hidden="true">-&gt;</span>
                  </button>
                </div>

                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 text-xs leading-4 text-mca-muted">
                  <span className="h-px bg-black/10" />
                  <strong className="font-normal">OR</strong>
                  <span className="h-px bg-black/10" />
                </div>

                <button
                  className="inline-flex min-h-10 w-full cursor-pointer items-center justify-center gap-3 rounded-xl border border-black/10 bg-white text-mca-ink hover:border-mca-blue-dark/30 hover:bg-[#f8fbff]"
                  type="button"
                >
                  <span
                    className="grid size-5 place-items-center rounded-sm bg-[#00519e] text-xs font-extrabold text-white"
                    aria-hidden="true"
                  >
                    D
                  </span>
                  <span>Sign in with DigiLocker</span>
                </button>

                <p className="m-0 text-center text-base text-mca-muted">
                  Don&apos;t have an account?{' '}
                  <a className="font-semibold text-mca-blue-dark no-underline" href="#register">
                    Register your company
                  </a>
                </p>
              </form>

              <nav className="flex flex-wrap justify-center gap-3 text-base leading-6 text-mca-muted sm:gap-8">
                <a className="no-underline" href="#security">
                  Security
                </a>
                <a className="no-underline" href="#privacy">
                  Privacy Policy
                </a>
                <a className="no-underline" href="#help">
                  Help Center
                </a>
              </nav>
            </div>
          </section>
        </div>
      </main>
    </React.Fragment>
  )
}

export default Login
