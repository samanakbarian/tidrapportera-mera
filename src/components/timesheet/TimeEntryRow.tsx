'use client'

import { Plus } from 'lucide-react'
import { TimeEntry, TimeEntryType, entryTypeColors } from '@/types'
import { formatDate, isToday } from '@/lib/date-utils'

interface TimeEntryRowProps {
    label: string
    subLabel?: string
    entryType: TimeEntryType
    weekDays: Date[]
    entries: TimeEntry[]
    onAddEntry: (date: string) => void
    onEditEntry: (entry: TimeEntry) => void
    onDeleteEntry: (id: string) => void
    getEntryLabel?: (entry: TimeEntry) => string
}

export function TimeEntryRow({
    label,
    subLabel,
    entryType,
    weekDays,
    entries,
    onAddEntry,
    onEditEntry,
    onDeleteEntry,
    getEntryLabel,
}: TimeEntryRowProps) {
    const getEntriesForDate = (date: Date): TimeEntry[] => {
        const dateStr = formatDate(date)
        return entries.filter(e => e.date === dateStr)
    }

    const colorClass = entryTypeColors[entryType]

    return (
        <div className="grid grid-cols-8 border-b border-[var(--border)] hover:bg-[var(--muted)]/20 transition-colors group">
            {/* Row label */}
            <div className="p-4">
                <p className="font-medium text-white truncate">{label}</p>
                {subLabel && (
                    <p className="text-xs text-[var(--muted-foreground)] mt-1">
                        {subLabel}
                    </p>
                )}
            </div>

            {/* Days */}
            {weekDays.map((day, i) => {
                const dayEntries = getEntriesForDate(day)
                const dayIsToday = isToday(day)
                const isWeekend = i >= 5
                const dateStr = formatDate(day)

                return (
                    <div
                        key={i}
                        className={`p-2 border-l border-[var(--border)] min-h-[80px] relative group/cell
              ${dayIsToday ? 'bg-blue-500/5' : ''}
              ${isWeekend ? 'bg-[var(--muted)]/20' : ''}`}
                    >
                        {dayEntries.length > 0 ? (
                            <div className="space-y-1">
                                {dayEntries.map((entry) => (
                                    <button
                                        key={entry.id}
                                        onClick={() => onEditEntry(entry)}
                                        className={`w-full p-2 rounded-lg text-left transition-all hover:scale-[1.02] hover:shadow-lg
                      border ${colorClass} animate-fade-in`}
                                    >
                                        <p className="font-semibold text-sm">{entry.hours}h</p>
                                        <p className="text-xs truncate opacity-80 mt-0.5">
                                            {getEntryLabel ? getEntryLabel(entry) : entry.description || entry.project?.name}
                                        </p>
                                    </button>
                                ))}
                            </div>
                        ) : (
                            <button
                                onClick={() => onAddEntry(dateStr)}
                                className="absolute inset-2 flex items-center justify-center rounded-lg border-2 border-dashed border-transparent 
                  opacity-0 group-hover/cell:opacity-100 group-hover/cell:border-[var(--border)] 
                  hover:!border-blue-500/50 hover:!bg-blue-500/10 transition-all"
                            >
                                <Plus size={18} className="text-[var(--muted-foreground)]" />
                            </button>
                        )}
                    </div>
                )
            })}
        </div>
    )
}
