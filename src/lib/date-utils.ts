import {
    format,
    startOfWeek,
    endOfWeek,
    eachDayOfInterval,
    addWeeks,
    subWeeks,
    isToday,
    isSameDay,
    parseISO,
} from 'date-fns'
import { sv } from 'date-fns/locale'

export function getWeekDays(date: Date): Date[] {
    const start = startOfWeek(date, { weekStartsOn: 1 }) // Monday
    const end = endOfWeek(date, { weekStartsOn: 1 })
    return eachDayOfInterval({ start, end })
}

export function formatDate(date: Date | string, formatStr: string = 'yyyy-MM-dd'): string {
    const d = typeof date === 'string' ? parseISO(date) : date
    return format(d, formatStr, { locale: sv })
}

export function formatDateShort(date: Date | string): string {
    return formatDate(date, 'EEE d/M')
}

export function formatDateLong(date: Date | string): string {
    return formatDate(date, 'EEEE d MMMM yyyy')
}

export function getWeekNumber(date: Date): number {
    const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()))
    const dayNum = d.getUTCDay() || 7
    d.setUTCDate(d.getUTCDate() + 4 - dayNum)
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1))
    return Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7)
}

export function getWeekRange(date: Date): { start: Date; end: Date } {
    return {
        start: startOfWeek(date, { weekStartsOn: 1 }),
        end: endOfWeek(date, { weekStartsOn: 1 }),
    }
}

export function navigateWeek(date: Date, direction: 'prev' | 'next'): Date {
    return direction === 'next' ? addWeeks(date, 1) : subWeeks(date, 1)
}

export { isToday, isSameDay, parseISO }
