import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import StudentDashboard from './StudentDashboard'
import SchoolDashboard from './SchoolDashboard'

export default function Dashboard() {
  const { user, role, signOut } = useAuth()
  const navigate = useNavigate()

  // Role-based routing
  if (role === 'student') return <StudentDashboard />
  if (role === 'school') return <SchoolDashboard />

  const handleSignOut = async () => {
    await signOut()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <nav className="border-b border-gray-200 bg-white px-6 py-4">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <span className="text-lg font-semibold">Lycée National</span>
          <div className="flex items-center gap-4">
            {role && (
              <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium capitalize text-indigo-600">
                {role}
              </span>
            )}
            <span className="text-sm text-gray-500">{user?.email}</span>
            <button
              onClick={handleSignOut}
              className="rounded bg-gray-200 px-3 py-1 text-sm hover:bg-gray-300"
            >
              Sign out
            </button>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-5xl px-6 py-8">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="mt-2 text-gray-600">
          Welcome back, {user?.email ?? 'user'}.
        </p>

        <div className="mt-8 rounded border border-gray-200 bg-white p-6">
          <p className="text-gray-500">
            Your platform intelligence content goes here.
          </p>
        </div>
      </main>
    </div>
  )
}
