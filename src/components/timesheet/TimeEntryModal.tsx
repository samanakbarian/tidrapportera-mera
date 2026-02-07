'use client'

import { X } from 'lucide-react'
import { useState, useEffect } from 'react'
import {
    TimeEntry,
    Project,
    TimesheetFormData,
    TimeEntryType,
    AbsenceType,
    InternalTimeType,
    entryTypeLabels,
    absenceTypeLabels,
    absenceTypeEmojis,
    internalTypeLabels,
    internalTypeEmojis,
} from '@/types'
import { formatDateLong } from '@/lib/date-utils'

interface TimeEntryModalProps {
    isOpen: boolean
    onClose: () => void
    onSave: (data: TimesheetFormData) => void
    projects: Project[]
    date: string
    entry: TimeEntry | null
}

const absenceTypes: AbsenceType[] = ['SICK', 'VAB', 'VACATION', 'PARENTAL', 'COMP_TIME', 'LEAVE', 'OTHER_ABSENCE']
const internalTypes: InternalTimeType[] = ['INTERNAL_MEETING', 'TRAINING', 'ADMIN', 'SALES', 'RECRUITMENT', 'BENCH', 'OTHER_INTERNAL']

export function TimeEntryModal({
    isOpen,
    onClose,
    onSave,
    projects,
    date,
    entry,
}: TimeEntryModalProps) {
    const [formData, setFormData] = useState<TimesheetFormData>({
        date,
        hours: 8,
        entryType: 'CLIENT_PROJECT',
        projectId: projects[0]?.id || '',
        description: '',
    })

    useEffect(() => {
        if (entry) {
            setFormData({
                date: entry.date,
                hours: entry.hours,
                entryType: entry.entryType,
                projectId: entry.projectId || '',
                absenceType: entry.absenceType || undefined,
                internalType: entry.internalType || undefined,
                description: entry.description || '',
            })
        } else {
            setFormData({
                date,
                hours: 8,
                entryType: 'CLIENT_PROJECT',
                projectId: projects[0]?.id || '',
                description: '',
            })
        }
    }, [entry, date, projects])

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        onSave(formData)
    }

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative glass-card w-full max-w-lg p-6 m-4 animate-fade-in max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-xl font-semibold text-white">
                            {entry ? 'Redigera tid' : 'Registrera tid'}
                        </h2>
                        <p className="text-sm text-[var(--muted-foreground)] mt-1">
                            {formatDateLong(date)}
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-lg hover:bg-[var(--muted)] transition-colors"
                    >
                        <X size={20} className="text-[var(--muted-foreground)]" />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Entry Type Selector */}
                    <div>
                        <label className="block text-sm font-medium text-[var(--muted-foreground)] mb-2">
                            Typ av tid
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                            {(['CLIENT_PROJECT', 'INTERNAL', 'ABSENCE'] as TimeEntryType[]).map((type) => (
                                <button
                                    key={type}
                                    type="button"
                                    onClick={() => setFormData({ ...formData, entryType: type, projectId: type === 'CLIENT_PROJECT' ? projects[0]?.id : undefined })}
                                    className={`py-3 px-4 rounded-xl font-medium transition-all border
                    ${formData.entryType === type
                                            ? type === 'CLIENT_PROJECT'
                                                ? 'bg-blue-500/20 border-blue-500 text-blue-300'
                                                : type === 'INTERNAL'
                                                    ? 'bg-purple-500/20 border-purple-500 text-purple-300'
                                                    : 'bg-orange-500/20 border-orange-500 text-orange-300'
                                            : 'bg-[var(--muted)] border-transparent text-[var(--muted-foreground)] hover:bg-[var(--border)]'
                                        }`}
                                >
                                    {entryTypeLabels[type]}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Conditional fields based on entry type */}
                    {formData.entryType === 'CLIENT_PROJECT' && (
                        <div>
                            <label className="block text-sm font-medium text-[var(--muted-foreground)] mb-2">
                                Projekt
                            </label>
                            <select
                                value={formData.projectId}
                                onChange={(e) => setFormData({ ...formData, projectId: e.target.value })}
                                className="input"
                                required
                            >
                                {projects.map((project) => (
                                    <option key={project.id} value={project.id}>
                                        {project.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    )}

                    {formData.entryType === 'ABSENCE' && (
                        <div>
                            <label className="block text-sm font-medium text-[var(--muted-foreground)] mb-2">
                                Frånvaroorsak
                            </label>
                            <div className="grid grid-cols-2 gap-2">
                                {absenceTypes.map((type) => (
                                    <button
                                        key={type}
                                        type="button"
                                        onClick={() => setFormData({ ...formData, absenceType: type })}
                                        className={`py-2 px-3 rounded-lg text-left transition-all flex items-center gap-2
                      ${formData.absenceType === type
                                                ? 'bg-orange-500/20 border border-orange-500 text-orange-300'
                                                : 'bg-[var(--muted)] text-[var(--muted-foreground)] hover:bg-[var(--border)]'
                                            }`}
                                    >
                                        <span>{absenceTypeEmojis[type]}</span>
                                        <span className="text-sm">{absenceTypeLabels[type]}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {formData.entryType === 'INTERNAL' && (
                        <div>
                            <label className="block text-sm font-medium text-[var(--muted-foreground)] mb-2">
                                Typ av intern tid
                            </label>
                            <div className="grid grid-cols-2 gap-2">
                                {internalTypes.map((type) => (
                                    <button
                                        key={type}
                                        type="button"
                                        onClick={() => setFormData({ ...formData, internalType: type })}
                                        className={`py-2 px-3 rounded-lg text-left transition-all flex items-center gap-2
                      ${formData.internalType === type
                                                ? 'bg-purple-500/20 border border-purple-500 text-purple-300'
                                                : 'bg-[var(--muted)] text-[var(--muted-foreground)] hover:bg-[var(--border)]'
                                            }`}
                                    >
                                        <span>{internalTypeEmojis[type]}</span>
                                        <span className="text-sm">{internalTypeLabels[type]}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Hours input */}
                    <div>
                        <label className="block text-sm font-medium text-[var(--muted-foreground)] mb-2">
                            Timmar
                        </label>
                        <div className="flex items-center gap-3">
                            {[4, 6, 8].map((h) => (
                                <button
                                    key={h}
                                    type="button"
                                    onClick={() => setFormData({ ...formData, hours: h })}
                                    className={`flex-1 py-2 rounded-lg font-medium transition-all
                    ${formData.hours === h
                                            ? 'bg-blue-500 text-white'
                                            : 'bg-[var(--muted)] text-[var(--muted-foreground)] hover:bg-[var(--border)]'
                                        }`}
                                >
                                    {h}h
                                </button>
                            ))}
                            <input
                                type="number"
                                value={formData.hours}
                                onChange={(e) => setFormData({ ...formData, hours: parseFloat(e.target.value) || 0 })}
                                className="input w-24 text-center"
                                min="0.5"
                                max="24"
                                step="0.5"
                                required
                            />
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-medium text-[var(--muted-foreground)] mb-2">
                            Beskrivning {formData.entryType === 'CLIENT_PROJECT' && '(valfritt)'}
                        </label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="input min-h-[80px] resize-none"
                            placeholder={
                                formData.entryType === 'CLIENT_PROJECT'
                                    ? 'Vad jobbade du med?'
                                    : formData.entryType === 'ABSENCE'
                                        ? 'Ev. kommentar...'
                                        : 'Beskriv arbetet...'
                            }
                        />
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="btn-secondary flex-1"
                        >
                            Avbryt
                        </button>
                        <button type="submit" className="btn-primary flex-1">
                            {entry ? 'Spara ändringar' : 'Spara'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
