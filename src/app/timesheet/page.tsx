import { Sidebar } from '@/components/layout/Sidebar'
import { TimesheetGrid } from '@/components/timesheet'

export default function TimesheetPage() {
    return (
        <div className="flex min-h-screen">
            <Sidebar />

            <main className="flex-1 md:ml-64 p-6 md:p-8">
                <div className="max-w-7xl mx-auto">
                    <TimesheetGrid />
                </div>
            </main>
        </div>
    )
}
