import { useState, useRef, useEffect } from 'react'
import { SparkleIcon } from './DashboardIcons.jsx'
import aiLogo from '../assets/ai_logo.png'

const PRE_PROMPTED_DATA = [
  {
    keywords: ['hello', 'hi', 'hey', 'namaste'],
    response: "Namaste! I'm your MCA AI Assistant. I can help you with company registration, filing DIN, checking application status, or navigating the portal. What can I do for you today?"
  },
  {
    keywords: ['din', 'director identification number'],
    response: "A Director Identification Number (DIN) is a unique 8-digit number assigned to a person who is or wants to become a director of a company. To file for a DIN, you need to use Form DIR-3 under the 'MCA Services' section."
  },
  {
    keywords: ['incorporation', 'register', 'company'],
    response: "To incorporate a company, you should use the SPICe+ (Simplified Proforma for Incorporating Company Electronically Plus) form. It's an integrated Web form offering 10 services by 3 different Ministries. You can start this in the 'My Applications' section."
  },
  {
    keywords: ['aoc-4', 'financial statement'],
    response: "Form AOC-4 is used for filing financial statements of the company with the Registrar. The due date is usually 30 days from the date of the Annual General Meeting (AGM)."
  },
  {
    keywords: ['mgt-7', 'annual return'],
    response: "Form MGT-7 is the annual return form that every company must file. It contains details about the company's registered office, principal business activities, shares, and indebtedness."
  },
  {
    keywords: ['help', 'support'],
    response: "I can help you navigate! You can find detailed guides in the 'Help & FAQs' section or reach out to the helpdesk at 0124-4832500."
  },
  {
    keywords: ['status', 'track'],
    response: "You can track your application status in the 'My Applications' section. Just look for your SRN (Service Request Number) to see the latest updates from the ministry."
  },
  {
    keywords: ['penalty', 'fine', 'late fee'],
    response: "Late filing of forms attracts additional fees. For most forms, the additional fee can range from 2x to 12x of the normal fee depending on the delay. It's always best to file within the due dates to avoid these penalties."
  },
  {
    keywords: ['kyc', 'dir-3 kyc'],
    response: "Every director who has been allotted a DIN on or before 31st March of a financial year must submit his/her KYC details in e-Form DIR-3 KYC by 30th September of the immediate next financial year."
  },
  {
    keywords: ['share capital', 'authorized capital'],
    response: "Authorized capital is the maximum amount of share capital that a company is authorized by its constitutional documents to issue to shareholders. You can increase this by filing Form SH-7 with the ROC."
  },
  {
    keywords: ['audit', 'auditor'],
    response: "Every company must appoint its first auditor within 30 days of incorporation. The appointment of a subsequent auditor is done at the AGM. Form ADT-1 is used for the appointment of an auditor."
  }
]

const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Namaste! I am your MCA AI Assistant. I can help you with company registration, document checks, or explaining compliance rules. How can I assist you today?' }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [mode, setMode] = useState('chat') // 'chat' or 'checker'
  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isTyping])

  const toggleChat = () => setIsOpen(!isOpen)

  const handleSend = (text = inputValue) => {
    if (!text.trim()) return

    const userMessage = { role: 'user', content: text }
    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsTyping(true)

    // Check for special modes
    if (text.toLowerCase().includes('check din')) {
      setTimeout(() => {
        setMessages(prev => [...prev, { role: 'assistant', content: "I've entered DIN Verification Mode. Please enter the 8-digit DIN you'd like to verify." }])
        setMode('checker')
        setIsTyping(false)
      }, 800)
      return
    }

    if (mode === 'checker') {
      setTimeout(() => {
        const isNumeric = /^\d+$/.test(text)
        if (isNumeric && text.length === 8) {
          setMessages(prev => [...prev, { role: 'assistant', content: `Verification Successful for DIN: ${text}. Status: ACTIVE. Director: [MOCK NAME]. Compliance: UP TO DATE.` }])
        } else {
          setMessages(prev => [...prev, { role: 'assistant', content: "That doesn't look like a valid 8-digit DIN. Please try again or type 'exit' to return to normal chat." }])
        }
        if (text.toLowerCase() === 'exit') setMode('chat')
        setIsTyping(false)
      }, 1200)
      return
    }

    // Normal response logic
    setTimeout(() => {
      const lowerText = text.toLowerCase()
      const foundResponse = PRE_PROMPTED_DATA.find(item => 
        item.keywords.some(keyword => lowerText.includes(keyword))
      )

      const response = foundResponse 
        ? foundResponse.response 
        : "I'm not sure I understand that specific query. Try asking about 'Penalties', 'KYC', 'Share Capital', or type 'Check DIN' to verify a status."

      setMessages(prev => [...prev, { role: 'assistant', content: response }])
      setIsTyping(false)
    }, 1000)
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-2 flex h-[550px] w-[400px] flex-col overflow-hidden rounded-2xl border border-white/20 bg-white/90 shadow-[0_20px_60px_rgba(0,0,0,0.25)] backdrop-blur-2xl transition-all duration-300 animate-in fade-in slide-in-from-bottom-4">
          {/* Header */}
          <div className="flex items-center justify-between bg-mca-blue p-5 text-white">
            <div className="flex items-center gap-3">
              <div className="grid size-10 place-items-center rounded-full bg-white overflow-hidden shadow-inner ring-2 ring-white/20">
                <img src={aiLogo} alt="AI Logo" className="size-full object-cover" />
              </div>
              <div>
                <div className="text-sm font-bold tracking-wide">MCA AI Assistant</div>
                <div className="flex items-center gap-1.5 text-[10px] opacity-80 font-medium">
                  <span className="size-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Online | Smart Helper
                </div>
              </div>
            </div>
            <button
              onClick={toggleChat}
              className="rounded-xl p-2 hover:bg-white/10 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
          </div>

          {/* Messages Area */}
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-5 space-y-4 bg-gradient-to-b from-mca-blue/5 to-transparent scroll-smooth"
          >
            {messages.map((msg, i) => (
              <div key={i} className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`size-8 rounded-full border overflow-hidden shrink-0 shadow-sm ${msg.role === 'user' ? 'bg-mca-blue border-white/20 text-white flex items-center justify-center text-[10px] font-bold' : 'bg-white border-mca-blue/10'}`}>
                  {msg.role === 'assistant' ? (
                    <img src={aiLogo} alt="AI" className="size-full object-cover" />
                  ) : (
                    'ME'
                  )}
                </div>
                <div className={`max-w-[80%] rounded-2xl p-3.5 text-sm leading-relaxed shadow-sm border ${
                  msg.role === 'user' 
                    ? 'bg-mca-blue text-white rounded-tr-none border-mca-blue/10' 
                    : 'bg-white text-mca-ink rounded-tl-none border-mca-blue/5'
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex items-start gap-3">
                <div className="size-8 rounded-full bg-white border border-mca-blue/10 overflow-hidden shrink-0 shadow-sm">
                  <img src={aiLogo} alt="AI" className="size-full object-cover" />
                </div>
                <div className="rounded-2xl rounded-tl-none bg-white p-3.5 shadow-sm border border-mca-blue/5">
                  <div className="flex gap-1">
                    <span className="size-1.5 rounded-full bg-mca-blue/40 animate-bounce"></span>
                    <span className="size-1.5 rounded-full bg-mca-blue/40 animate-bounce [animation-delay:0.2s]"></span>
                    <span className="size-1.5 rounded-full bg-mca-blue/40 animate-bounce [animation-delay:0.4s]"></span>
                  </div>
                </div>
              </div>
            )}

            {messages.length === 1 && (
              <div className="flex flex-col gap-2 pl-11">
                <button 
                  onClick={() => handleSend("How to incorporate a Company?")}
                  className="w-fit rounded-full border border-mca-blue/20 bg-white px-4 py-2 text-xs font-medium text-mca-blue hover:bg-mca-blue hover:text-white transition shadow-sm"
                >
                  Incorporate a Company
                </button>
                <button 
                  onClick={() => handleSend("What is DIN?")}
                  className="w-fit rounded-full border border-mca-blue/20 bg-white px-4 py-2 text-xs font-medium text-mca-blue hover:bg-mca-blue hover:text-white transition shadow-sm"
                >
                  Check DIN status
                </button>
                <button 
                  onClick={() => handleSend("How to file AOC-4?")}
                  className="w-fit rounded-full border border-mca-blue/20 bg-white px-4 py-2 text-xs font-medium text-mca-blue hover:bg-mca-blue hover:text-white transition shadow-sm"
                >
                  How to file AOC-4?
                </button>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-mca-blue/10 shadow-[0_-10px_20px_rgba(0,0,0,0.02)]">
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              className="relative flex items-center"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your query here..."
                className="w-full rounded-xl border border-mca-blue/10 bg-mca-panel px-4 py-3.5 pr-14 text-sm focus:outline-none focus:ring-2 focus:ring-mca-blue/30 transition shadow-inner"
              />
              <button 
                type="submit"
                className="absolute right-1.5 p-2.5 rounded-lg bg-mca-blue text-white hover:bg-mca-blue-dark transition-all shadow-md active:scale-95"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
              </button>
            </form>
            <div className="mt-3 text-[10px] text-center text-mca-muted font-semibold tracking-wide">
              POWERED BY MCA SARAL AI
            </div>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={toggleChat}
        className={`group relative flex h-16 w-16 items-center justify-center rounded-full bg-mca-blue text-white shadow-[0_12px_40px_rgba(11,92,173,0.5)] transition-all duration-300 hover:scale-110 active:scale-95 ${
          isOpen ? 'rotate-90' : ''
        }`}
      >
        <div className="absolute inset-0 rounded-full bg-mca-blue animate-ping opacity-20 group-hover:hidden"></div>
        {isOpen ? (
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        ) : (
          <div className="size-11 overflow-hidden rounded-full border-2 border-white/30 shadow-inner">
            <img src={aiLogo} alt="AI Chat" className="size-full object-cover" />
          </div>
        )}
      </button>
    </div>
  )
}

export default AIChatbot
