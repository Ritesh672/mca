import { Route, Routes } from 'react-router-dom'

import Home from '../pages/Home.jsx'
import Login from '../pages/Login.jsx'
import MyApplications from '../pages/MyApplications.jsx'
import PortalSection from '../pages/PortalSection.jsx'
import RegisterCompany from '../pages/RegisterCompany.jsx'
import Notifications from '../pages/Notifications.jsx'

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/notifications" element={<Notifications />} />
      <Route path="/about-mca" element={<PortalSection section="about" />} />
      <Route path="/acts-and-rules" element={<PortalSection section="acts" />} />
      <Route path="/my-applications" element={<MyApplications />} />
      <Route path="/mca-services" element={<PortalSection section="services" />} />
      <Route path="/help-and-faqs" element={<PortalSection section="help" />} />
      <Route path="/contact-us" element={<PortalSection section="contact" />} />
      <Route path="/register-company" element={<RegisterCompany />} />
    </Routes>
  )
}

export default AppRoutes
