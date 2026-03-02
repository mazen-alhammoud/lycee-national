import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AuthProvider from './components/AuthProvider'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import SignIn from './pages/SignIn'
import CreateAccount from './pages/CreateAccount'
import Dashboard from './pages/Dashboard'
import MyStudios from './pages/MyStudios'
import ExploreStudios from './pages/ExploreStudios'
import StudioDetail from './pages/StudioDetail'
import WeekDetail from './pages/WeekDetail'
import Growth from './pages/Growth'
import Portfolio from './pages/Portfolio'
import Insights from './pages/Insights'
import SchoolAnalytics from './pages/SchoolAnalytics'
import SchoolEngagement from './pages/SchoolEngagement'
import SchoolReadiness from './pages/SchoolReadiness'
import SchoolStudents from './pages/SchoolStudents'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sign-in" element={<SignIn />} />
          <Route path="/create-account" element={<CreateAccount />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/my-studios" element={<MyStudios />} />
            <Route path="/explore-studios" element={<ExploreStudios />} />
            <Route path="/growth" element={<Growth />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/studio/eng-603" element={<StudioDetail />} />
            <Route path="/studio/eng-603/week/:weekNumber" element={<WeekDetail />} />
            <Route path="/school/analytics" element={<SchoolAnalytics />} />
            <Route path="/school/engagement" element={<SchoolEngagement />} />
            <Route path="/school/readiness" element={<SchoolReadiness />} />
            <Route path="/school/students" element={<SchoolStudents />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
