export type Role = 'admin' | 'assistant'
export type Profile = { id: string; full_name: string | null; role: Role }
export type PageKey = 'dashboard' | 'students' | 'subscriptions' | 'payments' | 'teachers' | 'courses' | 'books' | 'book_sales' | 'expenses' | 'salaries' | 'reports' | 'settings'
