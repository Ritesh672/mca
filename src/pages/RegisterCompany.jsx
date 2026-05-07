import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet'

import {
  AlertIcon,
  CheckCircleIcon,
  FileIcon,
  PlusIcon,
  SparkleIcon,
} from '../components/DashboardIcons.jsx'
import HomeNavbar from '../components/HomeNavbar.jsx'
import HomeTopbar from '../components/HomeTopbar.jsx'

const steps = [
  'Company Info',
  'Directors',
  'Documents',
  'Review',
  'Submit',
]

const initialForm = {
  companyName: '',
  companyType: 'Private Limited Company',
  registrationState: 'Karnataka',
  address: '',
  email: '',
  mobile: '',
  authorizedCapital: '',
  businessActivity: '',
  directors: [
    {
      name: '',
      din: '',
      email: '',
      designation: 'Director',
    },
  ],
  moa: false,
  aoa: false,
  addressProof: false,
  idProof: false,
  panTan: false,
  otp: '',
  declaration: false,
  uploadedFiles: {}, // Now an object mapping doc keys to file data
}

const Field = ({ label, children, className = '', required = false }) => (
  <label className={`flex flex-col gap-2 ${className}`}>
    <span className="text-[15px] font-medium text-mca-ink flex items-center gap-1">
      {label}
      {required && <span className="text-red-500 font-bold">*</span>}
    </span>
    {children}
  </label>
)

const inputClass =
  'min-h-12 w-full rounded-lg border border-gray-200 bg-white px-4 text-[15px] text-mca-ink outline-none transition placeholder:text-gray-400 focus:border-mca-blue focus:shadow-[0_0_0_4px_rgba(24,95,165,0.12)]'

const Stepper = ({ currentStep, setCurrentStep }) => (
  <div className="mb-10 mt-6 lg:mb-14 lg:mt-10 overflow-x-auto pb-4 scrollbar-none">
    <div className="relative mx-auto flex min-w-[600px] justify-between px-4">
      <div className="absolute left-[10%] right-[10%] top-6 h-0.5 bg-gray-200" />
      {steps.map((step, index) => {
        const isActive = currentStep === index
        const isDone = currentStep > index

        return (
          <button
            className="relative z-10 flex cursor-pointer flex-col items-center gap-3 text-center"
            key={step}
            onClick={() => setCurrentStep(index)}
            type="button"
          >
            <span
              className={`grid size-12 place-items-center rounded-full border-2 font-display text-lg font-bold shadow-sm ${
                isActive
                  ? 'border-mca-blue bg-mca-blue text-white'
                  : isDone
                    ? 'border-mca-blue bg-[#e6f1fb] text-mca-blue'
                    : 'border-gray-200 bg-white text-gray-400'
              }`}
            >
              {isDone ? 'OK' : index + 1}
            </span>
            <span
              className={`text-sm font-semibold ${
                isActive ? 'text-mca-blue-dark' : 'text-gray-400'
              }`}
            >
              {step}
            </span>
          </button>
        )
      })}
    </div>
  </div>
)

const ApplicationCard = ({ submitted }) => (
  <div className="rounded-xl bg-linear-to-br from-mca-blue to-[#073c70] p-6 text-white shadow-lg">
    <div className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-white/70">
      Mock Identification Number (CIN)
    </div>
    <div className="mb-8 font-display text-2xl font-bold tracking-[0.12em]">
      U72900KA2025PTC------
    </div>
    <div className="flex items-end justify-between">
      <div>
        <div className="mb-2 text-[11px] uppercase tracking-[0.08em] text-white/60">
          Status
        </div>
        <div className="flex items-center gap-2 text-sm font-bold">
          <span className={`size-2 rounded-full ${submitted ? 'bg-[#84cc16]' : 'bg-[#eab308]'}`} />
          {submitted ? 'Application In Review' : 'Draft Application'}
        </div>
      </div>
      <div className="grid size-8 grid-cols-3 gap-0.5 opacity-40">
        {Array.from({ length: 9 }).map((_, index) => (
          <span className="bg-white" key={index} />
        ))}
      </div>
    </div>
  </div>
)

const GuidelineCard = ({ currentStep }) => {
  const copy = [
    [
      'Ensure the company name matches the RUN approval exactly.',
      'Registered office must be located in the selected state.',
      'Mobile number must be valid for OTP verification.',
    ],
    [
      'Add at least one director or authorized signatory.',
      'DIN or PAN details should match government records.',
      'Director email will receive application updates.',
    ],
    [
      'Upload clear, readable documents for faster review.',
      'MOA and AOA are mandatory for company incorporation.',
      'Address proof should be recent and valid.',
    ],
    [
      'Review all entries before final submission.',
      'Use Back if any section needs correction.',
      'OTP verification confirms authorized submission.',
    ],
    [
      'Accept the declaration before submitting.',
      'Submitted applications are sent for MCA review.',
      'A review message will be shown after submission.',
    ],
  ]

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center gap-2 text-lg font-medium text-mca-blue-dark">
        <span className="grid size-5 place-items-center rounded-full border border-mca-blue text-xs">
          i
        </span>
        Filing Guidelines
      </div>
      <div className="space-y-5">
        {copy[currentStep].map((item, index) => (
          <div className="flex gap-3" key={item}>
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#e6f1fb] text-xs font-bold text-mca-blue">
              {index + 1}
            </span>
            <p className="m-0 text-sm leading-6 text-gray-600">{item}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

const HelpCard = () => (
  <div className="rounded-xl border border-[#b5d4f4] bg-[#f0f7ff] p-6">
    <div className="mb-2 font-display text-base font-bold text-mca-blue-dark">Need Help?</div>
    <p className="m-0 mb-5 text-sm leading-6 text-gray-600">
      Our AI Compliance assistant can help you fill this form correctly.
    </p>
    <button
      className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#b5d4f4] bg-white text-sm font-bold text-mca-blue-dark"
      type="button"
    >
      <SparkleIcon size={16} /> Launch AI Assistant
    </button>
  </div>
)

const CompanyInfoStep = ({ form, update }) => (
  <div className="space-y-7">
    <Field label="Proposed Company Name" required>
      <div className="relative">
        <input
          className={`${inputClass} pr-32 uppercase`}
          onChange={(event) => update('companyName', event.target.value)}
          value={form.companyName}
          placeholder="ENTER COMPANY NAME"
        />
        {form.companyName.length > 3 && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md bg-[#e8f8ee] px-3 py-1.5 text-xs font-bold text-[#157a35]">
            Available
          </span>
        )}
      </div>
      <span className="text-xs italic text-gray-400">Name approval is required via RUN service</span>
    </Field>

    <div className="grid gap-6 md:grid-cols-2">
      <Field label="Company Type" required>
        <select
          className={inputClass}
          onChange={(event) => update('companyType', event.target.value)}
          value={form.companyType}
        >
          <option>Private Limited Company</option>
          <option>Public Limited Company</option>
          <option>One Person Company</option>
          <option>Limited Liability Partnership</option>
        </select>
      </Field>
      <Field label="State of Registration" required>
        <select
          className={inputClass}
          onChange={(event) => update('registrationState', event.target.value)}
          value={form.registrationState}
        >
          <option>Karnataka</option>
          <option>Maharashtra</option>
          <option>Delhi</option>
          <option>Gujarat</option>
          <option>Tamil Nadu</option>
        </select>
      </Field>
    </div>

    <Field label="Registered Office Address" required>
      <textarea
        className={`${inputClass} min-h-28 py-3`}
        onChange={(event) => update('address', event.target.value)}
        placeholder="Enter complete office address..."
        value={form.address}
      />
    </Field>

    <div className="grid gap-6 md:grid-cols-2">
      <Field label="Official Email Address" required>
        <input
          className={inputClass}
          onChange={(event) => update('email', event.target.value)}
          placeholder="contact@company.com"
          type="email"
          value={form.email}
        />
      </Field>
      <Field label="Official Mobile Number" required>
        <div className="flex">
          <span className="grid min-h-12 place-items-center rounded-l-lg border border-r-0 border-gray-200 bg-gray-50 px-4 text-gray-500">
            +91
          </span>
          <input
            className={`${inputClass} rounded-l-none`}
            onChange={(event) => update('mobile', event.target.value)}
            placeholder="9876543210"
            value={form.mobile}
          />
        </div>
      </Field>
    </div>

    <div className="grid gap-6 md:grid-cols-2">
      <Field label="Authorized Capital (in INR)" required>
        <input
          className={inputClass}
          onChange={(event) => update('authorizedCapital', event.target.value)}
          placeholder="e.g. 1000000"
          value={form.authorizedCapital}
        />
      </Field>
      <Field label="Primary Business Activity" required>
        <input
          className={inputClass}
          onChange={(event) => update('businessActivity', event.target.value)}
          placeholder="e.g. Software Services"
          value={form.businessActivity}
        />
      </Field>
    </div>
  </div>
)

const DirectorsStep = ({ form, setForm }) => {
  const updateDirector = (index, field, value) => {
    setForm((current) => ({
      ...current,
      directors: current.directors.map((director, directorIndex) =>
        directorIndex === index ? { ...director, [field]: value } : director,
      ),
    }))
  }

  const addDirector = () => {
    setForm((current) => ({
      ...current,
      directors: [
        ...current.directors,
        { name: '', din: '', email: '', designation: 'Director' },
      ],
    }))
  }

  return (
    <div className="space-y-5">
      {form.directors.map((director, index) => (
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-5" key={index}>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="m-0 font-display text-base font-semibold text-mca-ink">
              Director {index + 1}
            </h3>
            {director.din && (
              <span className="rounded-full bg-[#e6f1fb] px-3 py-1 text-xs font-bold text-mca-blue">
                DIN Linked
              </span>
            )}
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Full Name" required>
              <input
                className={inputClass}
                onChange={(event) => updateDirector(index, 'name', event.target.value)}
                value={director.name}
                placeholder="As per PAN/Aadhaar"
              />
            </Field>
            <Field label="DIN / PAN" required>
              <input
                className={inputClass}
                onChange={(event) => updateDirector(index, 'din', event.target.value)}
                value={director.din}
                placeholder="Enter 8-digit DIN or PAN"
              />
            </Field>
            <Field label="Email Address" required>
              <input
                className={inputClass}
                onChange={(event) => updateDirector(index, 'email', event.target.value)}
                type="email"
                value={director.email}
                placeholder="director@example.com"
              />
            </Field>
            <Field label="Designation" required>
              <select
                className={inputClass}
                onChange={(event) => updateDirector(index, 'designation', event.target.value)}
                value={director.designation}
              >
                <option>Managing Director</option>
                <option>Director</option>
                <option>Nominee Director</option>
                <option>Authorized Signatory</option>
              </select>
            </Field>
          </div>
        </div>
      ))}

      <button
        className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-mca-blue/25 bg-[#f0f7ff] px-4 text-sm font-bold text-mca-blue"
        onClick={addDirector}
        type="button"
      >
        <PlusIcon /> Add Another Director
      </button>
    </div>
  )
}

const DocumentsStep = ({ form, update }) => {
  const [activeUpload, setActiveUpload] = useState(null)
  const [uploadProgress, setUploadProgress] = useState(0)

  const docs = [
    { key: 'moa', label: 'Memorandum of Association (MOA)', desc: 'Required for incorporation filing', mandatory: true },
    { key: 'aoa', label: 'Articles of Association (AOA)', desc: 'Required for incorporation filing', mandatory: true },
    { key: 'addressProof', label: 'Registered Office Address Proof', desc: 'Utility bill or lease agreement', mandatory: true },
    { key: 'idProof', label: 'Director Identity Proof', desc: 'PAN, Aadhaar, Passport, or DIN record', mandatory: true },
    { key: 'panTan', label: 'PAN and TAN Application', desc: 'Auto-generated with SPICe+ submission', mandatory: false },
  ]

  const handleFileUpload = (key) => {
    setActiveUpload(key)
    setUploadProgress(0)

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setActiveUpload(null)
          update(key, true) // Mark as uploaded
          const fileData = { 
            name: `${key.toUpperCase()}_v1.pdf`, 
            size: '1.2 MB', 
            date: new Date().toLocaleDateString() 
          }
          update('uploadedFiles', { ...form.uploadedFiles, [key]: fileData })
          return 100
        }
        return prev + 20
      })
    }, 150)
  }

  const removeFile = (key) => {
    update(key, false)
    const newUploadedFiles = { ...form.uploadedFiles }
    delete newUploadedFiles[key]
    update('uploadedFiles', newUploadedFiles)
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-5">
        {docs.map((doc) => {
          const isUploaded = form[doc.key]
          const isUploading = activeUpload === doc.key

          return (
            <div
              className={`relative overflow-hidden rounded-xl border p-5 transition-all ${
                isUploaded 
                  ? 'border-emerald-200 bg-emerald-50/30' 
                  : 'border-gray-200 bg-white hover:border-mca-blue/30'
              }`}
              key={doc.key}
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className={`grid size-12 place-items-center rounded-xl shadow-sm ${
                    isUploaded ? 'bg-emerald-500 text-white' : 'bg-mca-blue/5 text-mca-blue'
                  }`}>
                    <FileIcon size={24} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[15px] font-bold text-mca-ink">{doc.label}</span>
                      {doc.mandatory && <span className="text-red-500 text-xs font-bold">* REQUIRED</span>}
                    </div>
                    <p className="m-0 mt-1 text-xs text-mca-muted">{doc.desc}</p>
                  </div>
                </div>

                {isUploaded ? (
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="text-xs font-bold text-emerald-600">UPLOADED</div>
                      <div className="text-[10px] text-gray-400">{form.uploadedFiles[doc.key]?.name}</div>
                    </div>
                    <button 
                      onClick={() => removeFile(doc.key)}
                      className="rounded-lg bg-white p-2 text-gray-400 hover:text-red-500 shadow-sm transition-colors"
                      title="Remove file"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
                    </button>
                  </div>
                ) : isUploading ? (
                  <div className="w-32">
                    <div className="mb-1.5 flex justify-between text-[10px] font-bold text-mca-blue">
                      <span>UPLOADING</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-mca-blue/10">
                      <div 
                        className="h-full bg-mca-blue transition-all duration-300"
                        style={{ width: `${uploadProgress}%` }}
                      ></div>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => handleFileUpload(doc.key)}
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-mca-blue px-5 text-sm font-bold text-white shadow-md hover:bg-mca-blue-dark active:scale-95 transition-all"
                  >
                    Upload File
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </div>

      <div className="rounded-xl bg-amber-50 p-4 border border-amber-100">
        <div className="flex gap-3">
          <div className="shrink-0 text-amber-500 mt-0.5">
            <AlertIcon size={18} />
          </div>
          <div className="text-[13px] leading-relaxed text-amber-800">
            <strong>Note:</strong> All mandatory documents must be uploaded to proceed. Please ensure documents are in PDF format and below 5MB in size.
          </div>
        </div>
      </div>
    </div>
  )
}

const ReviewStep = ({ form, update }) => (
  <div className="space-y-5">
    <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">
      <h3 className="m-0 mb-4 font-display text-lg font-semibold text-mca-ink">Application Summary</h3>
      <div className="grid gap-4 text-sm md:grid-cols-2">
        {[
          ['Company Name', form.companyName],
          ['Company Type', form.companyType],
          ['State', form.registrationState],
          ['Email', form.email],
          ['Mobile', `+91 ${form.mobile}`],
          ['Authorized Capital', `Rs. ${form.authorizedCapital}`],
          ['Business Activity', form.businessActivity],
          ['Directors', `${form.directors.length} director(s) added`],
        ].map(([label, value]) => (
          <div key={label}>
            <div className="text-xs uppercase tracking-[0.08em] text-gray-400">{label}</div>
            <div className="mt-1 font-medium text-mca-ink">{value || 'Not provided'}</div>
          </div>
        ))}
      </div>
    </div>

    <Field label="OTP Verification">
      <input
        className={inputClass}
        maxLength="6"
        onChange={(event) => update('otp', event.target.value)}
        placeholder="Enter 6 digit OTP"
        value={form.otp}
      />
      <span className="text-xs text-gray-400">
        Demo OTP sent to +91 {form.mobile || '9876543210'}
      </span>
    </Field>
  </div>
)

const SubmitStep = ({ form, update, submitted, onSubmit }) => (
  <div className="space-y-5">
    {submitted ? (
      <div className="rounded-xl border border-[#b5d4f4] bg-[#f0f7ff] p-8 text-center">
        <div className="mx-auto mb-4 grid size-14 place-items-center rounded-full bg-[#eaf3de] text-[#3b6d11]">
          <CheckCircleIcon size={28} />
        </div>
        <h3 className="m-0 font-display text-2xl font-bold text-mca-blue-dark">
          Your application is in review
        </h3>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-600">
          Demo application for {form.companyName || 'your company'} has been submitted
          to the Ministry of Corporate Affairs review queue. You will receive updates on
          the official email and mobile number entered in this form.
        </p>
      </div>
    ) : (
      <>
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">
          <div className="mb-3 flex items-center gap-2 text-mca-blue-dark">
            <AlertIcon /> Final Declaration
          </div>
          <p className="m-0 text-sm leading-6 text-gray-600">
            I confirm that the information provided in this incorporation application is
            accurate and complete to the best of my knowledge. This is a demo submission
            and no real MCA filing will be created.
          </p>
        </div>

        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-gray-200 bg-white p-4">
          <input
            checked={form.declaration}
            className="mt-1 size-5 accent-mca-blue"
            onChange={(event) => update('declaration', event.target.checked)}
            type="checkbox"
          />
          <span className="text-sm leading-6 text-gray-600">
            I accept the declaration and want to submit this application for review.
          </span>
        </label>

        <button
          className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-mca-blue px-5 text-base font-bold text-white disabled:cursor-not-allowed disabled:bg-gray-300"
          disabled={!form.declaration}
          onClick={onSubmit}
          type="button"
        >
          Submit Application
        </button>
      </>
    )}
  </div>
)

const RegisterCompany = () => {
  const [currentStep, setCurrentStep] = useState(0)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

  const update = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
  }

  const isStepValid = useMemo(() => {
    if (currentStep === 0) {
      return (
        form.companyName &&
        form.address &&
        form.email &&
        form.mobile &&
        form.authorizedCapital &&
        form.businessActivity
      )
    }
    if (currentStep === 1) {
      return form.directors.every(d => d.name && d.din && d.email)
    }
    if (currentStep === 2) {
      // Required documents
      return form.moa && form.aoa && form.addressProof && form.idProof
    }
    if (currentStep === 3) {
      return form.otp && form.otp.length === 6
    }
    return true
  }, [currentStep, form])

  const currentTitle = useMemo(() => {
    if (submitted) return 'Application Submitted'
    return `Step ${currentStep + 1}: ${steps[currentStep]}`
  }, [currentStep, submitted])

  const goNext = () => {
    if (isStepValid) {
      setCurrentStep((step) => Math.min(step + 1, steps.length - 1))
    }
  }

  const goBack = () => {
    setCurrentStep((step) => Math.max(step - 1, 0))
  }

  const renderStep = () => {
    if (currentStep === 0) return <CompanyInfoStep form={form} update={update} />
    if (currentStep === 1) return <DirectorsStep form={form} setForm={setForm} />
    if (currentStep === 2) return <DocumentsStep form={form} update={update} />
    if (currentStep === 3) return <ReviewStep form={form} update={update} />
    return (
      <SubmitStep
        form={form}
        onSubmit={() => setSubmitted(true)}
        submitted={submitted}
        update={update}
      />
    )
  }

  return (
    <>
      <Helmet>
        <title>Register Company - MCA Saral</title>
        <meta property="og:title" content="Register Company - MCA Saral" />
      </Helmet>

      <div className="min-h-screen bg-mca-panel font-sans text-mca-ink">
        <HomeNavbar 
          active="applications" 
          isOpen={isMenuOpen} 
          onClose={() => setIsMenuOpen(false)} 
        />
        <HomeTopbar onMenuClick={() => setIsMenuOpen(true)} />

        <main className="pt-[68px] lg:ml-[272px]">
          <div className="mx-auto max-w-[1250px] px-4 py-8 sm:px-7">
            <div className="mb-10">
              <h1 className="m-0 font-display text-[34px] font-bold leading-tight text-mca-blue-dark">
                Register New Company
              </h1>
              <p className="mt-3 text-base leading-6 text-mca-muted">
                Complete the following steps to submit your incorporation application to
                the Ministry of Corporate Affairs.
              </p>
            </div>

            <Stepper currentStep={currentStep} setCurrentStep={setCurrentStep} />

            <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_380px]">
              <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-5">
                  <h2 className="m-0 font-display text-2xl font-bold text-mca-ink">
                    {currentTitle}
                  </h2>
                  <span className="rounded-full bg-gray-100 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.08em] text-gray-600">
                    Form INC-32 (SPICe+)
                  </span>
                </div>

                {renderStep()}

                {!submitted && (
                  <div className="mt-8 flex items-center justify-between border-t border-gray-100 pt-7">
                    <button
                      className="min-h-12 rounded-lg bg-gray-100 px-8 text-base font-medium text-gray-400 enabled:text-mca-muted enabled:hover:bg-gray-200 disabled:cursor-not-allowed"
                      disabled={currentStep === 0}
                      onClick={goBack}
                      type="button"
                    >
                      Back
                    </button>
                    {currentStep < steps.length - 1 ? (
                      <button
                        className={`min-h-12 rounded-lg px-8 text-base font-medium text-white shadow-md transition-all ${
                          isStepValid 
                            ? 'bg-mca-blue hover:bg-[#104e8f]' 
                            : 'bg-gray-300 cursor-not-allowed opacity-70'
                        }`}
                        onClick={goNext}
                        disabled={!isStepValid}
                        type="button"
                      >
                        {isStepValid ? 'Save & Continue' : 'Fill Required Fields'}
                      </button>
                    ) : null}
                  </div>
                )}
              </section>

              <aside className="space-y-6">
                <ApplicationCard submitted={submitted} />
                <GuidelineCard currentStep={currentStep} />
                <HelpCard />
              </aside>
            </div>
          </div>
        </main>
      </div>
    </>
  )
}

export default RegisterCompany
