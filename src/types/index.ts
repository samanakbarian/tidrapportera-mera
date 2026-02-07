// Typ-definitioner för tidrapportering

export interface TimeEntry {
    id: string
    date: string
    hours: number
    description: string | null
    entryType: TimeEntryType
    status: TimeEntryStatus
    userId: string
    projectId: string | null
    project?: Project | null
    absenceType?: AbsenceType | null
    internalType?: InternalTimeType | null
    user?: User
    approvedAt?: string | null
    approvedBy?: string | null
    createdAt: string
    updatedAt: string
}

export type TimeEntryType = 'CLIENT_PROJECT' | 'INTERNAL' | 'ABSENCE'
export type TimeEntryStatus = 'PENDING' | 'SUBMITTED' | 'APPROVED' | 'REJECTED' | 'INVOICED'

export type AbsenceType =
    | 'SICK'
    | 'VAB'
    | 'VACATION'
    | 'PARENTAL'
    | 'COMP_TIME'
    | 'LEAVE'
    | 'OTHER_ABSENCE'

export type InternalTimeType =
    | 'INTERNAL_MEETING'
    | 'TRAINING'
    | 'ADMIN'
    | 'SALES'
    | 'RECRUITMENT'
    | 'BENCH'
    | 'OTHER_INTERNAL'

export interface Project {
    id: string
    name: string
    description?: string | null
    status: ProjectStatus
    hourlyRate?: number | null
    clientId: string
    client?: Client
}

export type ProjectStatus = 'DRAFT' | 'ACTIVE' | 'PAUSED' | 'COMPLETED' | 'CANCELLED'

export interface Client {
    id: string
    name: string
    orgNumber?: string | null
    email?: string | null
    phone?: string | null
    status: ClientStatus
}

export type ClientStatus = 'LEAD' | 'ACTIVE' | 'INACTIVE' | 'CHURNED'

export interface User {
    id: string
    email: string
    name?: string | null
    role: UserRole
    avatar?: string | null
}

export type UserRole = 'ADMIN' | 'MANAGER' | 'CONSULTANT' | 'CLIENT'

// För veckovis tidrapportering
export interface WeeklyTimesheet {
    weekNumber: number
    year: number
    startDate: string
    endDate: string
    entries: DailyEntry[]
    totalHours: number
}

export interface DailyEntry {
    date: string
    dayName: string
    isToday: boolean
    isWeekend: boolean
    entries: TimeEntry[]
    totalHours: number
}

export interface TimesheetFormData {
    date: string
    hours: number
    entryType: TimeEntryType
    projectId?: string
    absenceType?: AbsenceType
    internalType?: InternalTimeType
    description: string
}

// Status-hjälpare
export const statusLabels: Record<TimeEntryStatus, string> = {
    PENDING: 'Ej inskickad',
    SUBMITTED: 'Inväntar godkännande',
    APPROVED: 'Godkänd',
    REJECTED: 'Avvisad',
    INVOICED: 'Fakturerad',
}

export const statusColors: Record<TimeEntryStatus, string> = {
    PENDING: 'bg-gray-100 text-gray-700',
    SUBMITTED: 'bg-yellow-100 text-yellow-700',
    APPROVED: 'bg-green-100 text-green-700',
    REJECTED: 'bg-red-100 text-red-700',
    INVOICED: 'bg-blue-100 text-blue-700',
}

// Entry type labels och färger
export const entryTypeLabels: Record<TimeEntryType, string> = {
    CLIENT_PROJECT: 'Kundprojekt',
    INTERNAL: 'Intern tid',
    ABSENCE: 'Frånvaro',
}

export const entryTypeColors: Record<TimeEntryType, string> = {
    CLIENT_PROJECT: 'bg-blue-500/20 border-blue-500/30 text-blue-300',
    INTERNAL: 'bg-purple-500/20 border-purple-500/30 text-purple-300',
    ABSENCE: 'bg-orange-500/20 border-orange-500/30 text-orange-300',
}

// Frånvarotyp labels
export const absenceTypeLabels: Record<AbsenceType, string> = {
    SICK: 'Sjukdom',
    VAB: 'VAB',
    VACATION: 'Semester',
    PARENTAL: 'Föräldraledighet',
    COMP_TIME: 'Kompledighet',
    LEAVE: 'Tjänstledighet',
    OTHER_ABSENCE: 'Annan frånvaro',
}

export const absenceTypeEmojis: Record<AbsenceType, string> = {
    SICK: '🤒',
    VAB: '👶',
    VACATION: '🏖️',
    PARENTAL: '👨‍👩‍👧',
    COMP_TIME: '⏰',
    LEAVE: '📋',
    OTHER_ABSENCE: '📝',
}

// Intern tid labels
export const internalTypeLabels: Record<InternalTimeType, string> = {
    INTERNAL_MEETING: 'Internt möte',
    TRAINING: 'Utbildning',
    ADMIN: 'Administration',
    SALES: 'Försäljning',
    RECRUITMENT: 'Rekrytering',
    BENCH: 'Mellan uppdrag',
    OTHER_INTERNAL: 'Övrigt internt',
}

export const internalTypeEmojis: Record<InternalTimeType, string> = {
    INTERNAL_MEETING: '👥',
    TRAINING: '📚',
    ADMIN: '📂',
    SALES: '💼',
    RECRUITMENT: '🔍',
    BENCH: '☕',
    OTHER_INTERNAL: '📌',
}
