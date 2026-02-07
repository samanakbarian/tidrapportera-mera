'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
    Clock,
    Users,
    Building2,
    Calendar,
    FileText,
    BarChart3,
    Settings,
    LogOut,
    Menu,
    X,
} from 'lucide-react'
import { useState } from 'react'

const navItems = [
    { href: '/timesheet', label: 'Tidrapport', icon: Clock },
    { href: '/candidates', label: 'Konsulter', icon: Users },
    { href: '/clients', label: 'Kunder', icon: Building2 },
    { href: '/schedule', label: 'Bemanning', icon: Calendar },
    { href: '/invoices', label: 'Fakturor', icon: FileText },
    { href: '/reports', label: 'Rapporter', icon: BarChart3 },
]

export function Sidebar() {
    const pathname = usePathname()
    const [mobileOpen, setMobileOpen] = useState(false)

    return (
        <>
            {/* Mobile menu button */}
            <button
                className="fixed top-4 left-4 z-50 md:hidden btn-secondary p-2"
                onClick={() => setMobileOpen(!mobileOpen)}
            >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            {/* Backdrop for mobile */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed left-0 top-0 h-full w-64 glass-card z-50 transition-transform duration-300 ease-out
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
            >
                <div className="flex flex-col h-full">
                    {/* Logo */}
                    <div className="p-6 border-b border-[var(--border)]">
                        <Link href="/" className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                                <span className="text-white font-bold text-lg">T</span>
                            </div>
                            <span className="text-xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
                                Tidrapportera Mera
                            </span>
                        </Link>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                        {navItems.map((item) => {
                            const isActive = pathname === item.href || pathname?.startsWith(item.href + '/')
                            const Icon = item.icon

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setMobileOpen(false)}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                    ${isActive
                                            ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-white border border-blue-500/30'
                                            : 'text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-white'
                                        }`}
                                >
                                    <Icon size={20} className={isActive ? 'text-blue-400' : ''} />
                                    <span className="font-medium">{item.label}</span>
                                </Link>
                            )
                        })}
                    </nav>

                    {/* Bottom section */}
                    <div className="p-4 border-t border-[var(--border)] space-y-1">
                        <Link
                            href="/settings"
                            className="flex items-center gap-3 px-4 py-3 rounded-xl text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-white transition-colors"
                        >
                            <Settings size={20} />
                            <span className="font-medium">Inställningar</span>
                        </Link>
                        <button
                            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-[var(--muted-foreground)] hover:bg-red-500/10 hover:text-red-400 transition-colors"
                        >
                            <LogOut size={20} />
                            <span className="font-medium">Logga ut</span>
                        </button>
                    </div>
                </div>
            </aside>
        </>
    )
}
