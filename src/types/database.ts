export type AppRole = 'admin' | 'student' | 'counselor' | 'parent' | 'school'

export interface Profile {
  id: string
  role: AppRole
  full_name: string | null
  created_at: string
  updated_at: string
}
