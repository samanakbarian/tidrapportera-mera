'use client'

import { ChevronLeft, ChevronRight, Plus, Send } from 'lucide-react'
import { useState, useEffect } from 'react'
import {
    getWeekDays,
    getWeekNumber,
    formatDate,
    formatDateShort,
    navigateWeek,
    isToday,
} from '@/lib/date-utils'
import {
    TimeEntry,
    Project,
    TimesheetFormData,
    entryTypeColors,
    absenceTypeLabels,
    absenceTypeEmojis,
    internalTypeLabels,
    internalTypeEmojis,
} from '@/types'
import { TimeEntryRow } from './TimeEntryRow'
import { TimeEntryModal } from './TimeEntryModal'

// Demo-data för projects
const demoProjects: Project[] = [
    { id: '1', name: 'Acme Corp - Webbutveckling', status: 'ACTIVE', clientId: 'c1', hourlyRate: 1200 },
    { id: '2', name: 'TechStart - App-projekt', status: 'ACTIVE', clientId: 'c2', hourlyRate: 1100 },
    { id: '3', name: 'GreenEnergy - Konsultation', status: 'ACTIVE', clientId: 'c3', hourlyRate: 1300 },
]

// Rader för intern tid och frånvaro
const internalRows = [
    { id: 'internal', name: '💼 Intern tid', type: 'INTERNAL' as const },
    { id: 'absence', name: '📅 Frånvaro', type: 'ABSENCE' as const },
]

export function TimesheetGrid() {
    const [currentDate, setCurrentDate] = useState(new Date())
    const [entries, setEntries] = useState<TimeEntry[]>([])
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [selectedDate, setSelectedDate] = useState<string | null>(null)
    const [editingEntry, setEditingEntry] = useState<TimeEntry | null>(null)
    const [selectedEntryType, setSelectedEntryType] = useState<'CLIENT_PROJECT' | 'INTERNAL' | 'ABSENCE'>('CLIENT_PROJECT')

    const weekDays = getWeekDays(currentDate)
    const weekNumber = getWeekNumber(currentDate)

    // Demo-data för entries
    useEffect(() => {
        const demoEntries: TimeEntry[] = [
            {
                id: '1',
                date: formatDate(weekDays[0]),
                hours: 8,
                description: 'Frontend-utveckling',
                entryType: 'CLIENT_PROJECT',
                status: 'APPROVED',
                userId: 'u1',
                projectId: '1',
                project: demoProjects[0],
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            },
            {
                id: '2',
                date: formatDate(weekDays[1]),
                hours: 7.5,
                description: 'API-integration',
                entryType: 'CLIENT_PROJECT',
                status: 'SUBMITTED',
                userId: 'u1',
                projectId: '1',
                project: demoProjects[0],
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            },
            {
                id: '3',
                date: formatDate(weekDays[2]),
                hours: 4,
                description: 'Möte med kund',
                entryType: 'CLIENT_PROJECT',
                status: 'PENDING',
                userId: 'u1',
                projectId: '2',
                project: demoProjects[1],
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            },
            {
                id: '4',
                date: formatDate(weekDays[2]),
                hours: 4,
                description: 'Internt möte',
                entryType: 'INTERNAL',
                internalType: 'INTERNAL_MEETING',
                status: 'PENDING',
                userId: 'u1',
                projectId: null,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            },
            {
                id: '5',
                date: formatDate(weekDays[4]),
                hours: 8,
                description: 'Sjuk',
                entryType: 'ABSENCE',
                absenceType: 'SICK',
                status: 'APPROVED',
                userId: 'u1',
                projectId: null,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            },
        ]
        setEntries(demoEntries)
    }, []) // Only run once on mount

    const handlePrevWeek = () => setCurrentDate(navigateWeek(currentDate, 'prev'))
    const handleNextWeek = () => setCurrentDate(navigateWeek(currentDate, 'next'))
    const handleToday = () => setCurrentDate(new Date())

    const handleAddEntry = (date: string, entryType: 'CLIENT_PROJECT' | 'INTERNAL' | 'ABSENCE' = 'CLIENT_PROJECT') => {
        setSelectedDate(date)
        setSelectedEntryType(entryType)
        setEditingEntry(null)
        setIsModalOpen(true)
    }

    const handleEditEntry = (entry: TimeEntry) => {
        setEditingEntry(entry)
        setSelectedDate(entry.date)
        setSelectedEntryType(entry.entryType)
        setIsModalOpen(true)
    }

    const handleSaveEntry = (data: TimesheetFormData) => {
        if (editingEntry) {
            // Update existing
            setEntries(prev => prev.map(e =>
                e.id === editingEntry.id
                    ? {
                        ...e,
                        ...data,
                        project: data.projectId ? demoProjects.find(p => p.id === data.projectId) : null
                    }
                    : e
            ))
        } else {
            // Create new
            const newEntry: TimeEntry = {
                id: crypto.randomUUID(),
                date: data.date,
                hours: data.hours,
                description: data.description,
                entryType: data.entryType,
                status: 'PENDING',
                userId: 'u1',
                projectId: data.projectId || null,
                project: data.projectId ? demoProjects.find(p => p.id === data.projectId) : null,
                absenceType: data.absenceType,
                internalType: data.internalType,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            }
            setEntries(prev => [...prev, newEntry])
        }
        setIsModalOpen(false)
    }

    const handleDeleteEntry = (id: string) => {
        setEntries(prev => prev.filter(e => e.id !== id))
    }

    const getEntriesForDate = (date: Date): TimeEntry[] => {
        const dateStr = formatDate(date)
        return entries.filter(e => e.date === dateStr)
    }

    const getTotalHours = (): number => {
        return entries.reduce((sum, e) => sum + e.hours, 0)
    }

    const getDayTotal = (date: Date): number => {
        return getEntriesForDate(date).reduce((sum, e) => sum + e.hours, 0)
    }

    const getClientHours = (): number => {
        return entries.filter(e => e.entryType === 'CLIENT_PROJECT').reduce((sum, e) => sum + e.hours, 0)
    }

    const getInternalHours = (): number => {
        return entries.filter(e => e.entryType === 'INTERNAL').reduce((sum, e) => sum + e.hours, 0)
    }

    const getAbsenceHours = (): number => {
        return entries.filter(e => e.entryType === 'ABSENCE').reduce((sum, e) => sum + e.hours, 0)
    }

    // Helper to get display label for entry
    const getEntryLabel = (entry: TimeEntry): string => {
        if (entry.entryType === 'ABSENCE' && entry.absenceType) {
            return `${absenceTypeEmojis[entry.absenceType]} ${absenceTypeLabels[entry.absenceType]}`
        }
        if (entry.entryType === 'INTERNAL' && entry.internalType) {
            return `${internalTypeEmojis[entry.internalType]} ${internalTypeLabels[entry.internalType]}`
        }
        return entry.project?.name || 'Okänt projekt'
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-white">Tidrapportering</h1>
                    <p className="text-[var(--muted-foreground)]">Registrera dina arbetstimmar</p>
                </div>

                <div className="flex items-center gap-3">
                    <button onClick={handleToday} className="btn-secondary text-sm">
                        Idag
                    </button>
                    <button onClick={() => { }} className="btn-primary flex items-center gap-2">
                        <Send size={18} />
                        Skicka vecka
                    </button>
                </div>
            </div>

            {/* Week navigator */}
            <div className="glass-card p-4">
                <div className="flex items-center justify-between">
                    <button
                        onClick={handlePrevWeek}
                        className="p-2 rounded-lg hover:bg-[var(--muted)] transition-colors"
                    >
                        <ChevronLeft size={24} className="text-[var(--muted-foreground)]" />
                    </button>

                    <div className="text-center">
                        <h2 className="text-lg font-semibold text-white">
                            Vecka {weekNumber}
                        </h2>
                        <p className="text-sm text-[var(--muted-foreground)]">
                            {formatDate(weekDays[0], 'd MMM')} - {formatDate(weekDays[6], 'd MMM yyyy')}
                        </p>
                    </div>

                    <button
                        onClick={handleNextWeek}
                        className="p-2 rounded-lg hover:bg-[var(--muted)] transition-colors"
                    >
                        <ChevronRight size={24} className="text-[var(--muted-foreground)]" />
                    </button>
                </div>
            </div>

            {/* Timesheet grid */}
            <div className="glass-card overflow-hidden overflow-x-auto">
                {/* Days header */}
                <div className="grid grid-cols-8 border-b border-[var(--border)] min-w-[800px]">
                    <div className="p-4 text-sm font-medium text-[var(--muted-foreground)]">
                        Projekt / Aktivitet
                    </div>
                    {weekDays.map((day, i) => {
                        const dayIsToday = isToday(day)
                        const isWeekend = i >= 5

                        return (
                            <div
                                key={i}
                                className={`p-4 text-center border-l border-[var(--border)] transition-colors
                  ${dayIsToday ? 'bg-blue-500/10' : ''}
                  ${isWeekend ? 'bg-[var(--muted)]/30' : ''}`}
                            >
                                <p className={`text-sm font-medium ${dayIsToday ? 'text-blue-400' : 'text-[var(--muted-foreground)]'}`}>
                                    {formatDateShort(day)}
                                </p>
                                {getDayTotal(day) > 0 && (
                                    <p className="text-xs text-[var(--muted-foreground)] mt-1">
                                        {getDayTotal(day)}h
                                    </p>
                                )}
                            </div>
                        )
                    })}
                </div>

                {/* Client projects section */}
                <div className="border-b-2 border-blue-500/30 min-w-[800px]">
                    <div className="px-4 py-2 bg-blue-500/10 text-blue-400 text-xs font-semibold uppercase tracking-wide">
                        Kundprojekt
                    </div>
                    {demoProjects.map(project => (
                        <TimeEntryRow
                            key={project.id}
                            label={project.name}
                            subLabel={project.hourlyRate ? `${project.hourlyRate} kr/h` : undefined}
                            entryType="CLIENT_PROJECT"
                            weekDays={weekDays}
                            entries={entries.filter(e => e.projectId === project.id && e.entryType === 'CLIENT_PROJECT')}
                            onAddEntry={(date) => handleAddEntry(date, 'CLIENT_PROJECT')}
                            onEditEntry={handleEditEntry}
                            onDeleteEntry={handleDeleteEntry}
                        />
                    ))}
                </div>

                {/* Internal time section */}
                <div className="border-b-2 border-purple-500/30 min-w-[800px]">
                    <div className="px-4 py-2 bg-purple-500/10 text-purple-400 text-xs font-semibold uppercase tracking-wide">
                        Intern tid
                    </div>
                    <TimeEntryRow
                        label="💼 Intern tid"
                        entryType="INTERNAL"
                        weekDays={weekDays}
                        entries={entries.filter(e => e.entryType === 'INTERNAL')}
                        onAddEntry={(date) => handleAddEntry(date, 'INTERNAL')}
                        onEditEntry={handleEditEntry}
                        onDeleteEntry={handleDeleteEntry}
                        getEntryLabel={(entry) => entry.internalType ? `${internalTypeEmojis[entry.internalType]} ${internalTypeLabels[entry.internalType]}` : 'Intern'}
                    />
                </div>

                {/* Absence section */}
                <div className="min-w-[800px]">
                    <div className="px-4 py-2 bg-orange-500/10 text-orange-400 text-xs font-semibold uppercase tracking-wide">
                        Frånvaro
                    </div>
                    <TimeEntryRow
                        label="📅 Frånvaro"
                        entryType="ABSENCE"
                        weekDays={weekDays}
                        entries={entries.filter(e => e.entryType === 'ABSENCE')}
                        onAddEntry={(date) => handleAddEntry(date, 'ABSENCE')}
                        onEditEntry={handleEditEntry}
                        onDeleteEntry={handleDeleteEntry}
                        getEntryLabel={(entry) => entry.absenceType ? `${absenceTypeEmojis[entry.absenceType]} ${absenceTypeLabels[entry.absenceType]}` : 'Frånvaro'}
                    />
                </div>

                {/* Totals row */}
                <div className="grid grid-cols-8 border-t-2 border-[var(--border)] bg-[var(--muted)]/50 min-w-[800px]">
                    <div className="p-4 font-semibold text-white">
                        Totalt
                    </div>
                    {weekDays.map((day, i) => (
                        <div key={i} className="p-4 text-center border-l border-[var(--border)]">
                            <span className="font-semibold text-white">
                                {getDayTotal(day) > 0 ? `${getDayTotal(day)}h` : '-'}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Week summary */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="glass-card p-6">
                    <p className="text-sm text-[var(--muted-foreground)]">Total denna vecka</p>
                    <p className="text-3xl font-bold text-white mt-2">{getTotalHours()}h</p>
                </div>
                <div className="glass-card p-6">
                    <p className="text-sm text-[var(--muted-foreground)]">Kundtid</p>
                    <p className="text-3xl font-bold text-blue-400 mt-2">{getClientHours()}h</p>
                </div>
                <div className="glass-card p-6">
                    <p className="text-sm text-[var(--muted-foreground)]">Intern tid</p>
                    <p className="text-3xl font-bold text-purple-400 mt-2">{getInternalHours()}h</p>
                </div>
                <div className="glass-card p-6">
                    <p className="text-sm text-[var(--muted-foreground)]">Frånvaro</p>
                    <p className="text-3xl font-bold text-orange-400 mt-2">{getAbsenceHours()}h</p>
                </div>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <TimeEntryModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    onSave={handleSaveEntry}
                    projects={demoProjects}
                    date={selectedDate || formatDate(new Date())}
                    entry={editingEntry}
                />
            )}
        </div>
    )
}
