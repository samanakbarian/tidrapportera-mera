import Link from 'next/link'
import { Sidebar } from '@/components/layout/Sidebar'
import { Clock, Users, Building2, FileText, TrendingUp, ArrowRight } from 'lucide-react'

const stats = [
  { label: 'Timmar denna vecka', value: '32.5', change: '+5.5', icon: Clock },
  { label: 'Aktiva konsulter', value: '12', change: '+2', icon: Users },
  { label: 'Aktiva kunder', value: '8', change: '', icon: Building2 },
  { label: 'Öppna fakturor', value: '5', change: '142 500 kr', icon: FileText },
]

const quickActions = [
  { label: 'Ny tidrapport', href: '/timesheet', color: 'from-blue-500 to-blue-600' },
  { label: 'Ny konsult', href: '/candidates/new', color: 'from-purple-500 to-purple-600' },
  { label: 'Ny kund', href: '/clients/new', color: 'from-green-500 to-green-600' },
  { label: 'Ny faktura', href: '/invoices/new', color: 'from-orange-500 to-orange-600' },
]

export default function Home() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <main className="flex-1 md:ml-64 p-6 md:p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Welcome header */}
          <div className="glass-card p-8 bg-gradient-to-br from-blue-500/10 to-purple-500/10 border-blue-500/20">
            <h1 className="text-3xl font-bold text-white">
              Välkommen tillbaka! 👋
            </h1>
            <p className="text-[var(--muted-foreground)] mt-2 text-lg">
              Här är en översikt av din verksamhet
            </p>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, i) => {
              const Icon = stat.icon
              return (
                <div key={i} className="glass-card p-6 group hover:border-blue-500/30 transition-all duration-300">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-[var(--muted-foreground)]">{stat.label}</p>
                      <p className="text-3xl font-bold text-white mt-2">{stat.value}</p>
                      {stat.change && (
                        <p className="text-sm text-green-400 mt-1 flex items-center gap-1">
                          <TrendingUp size={14} />
                          {stat.change}
                        </p>
                      )}
                    </div>
                    <div className="p-3 rounded-xl bg-[var(--muted)] group-hover:bg-blue-500/20 transition-colors">
                      <Icon size={24} className="text-[var(--muted-foreground)] group-hover:text-blue-400 transition-colors" />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Quick actions */}
          <div>
            <h2 className="text-xl font-semibold text-white mb-4">Snabbåtgärder</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {quickActions.map((action, i) => (
                <Link
                  key={i}
                  href={action.href}
                  className={`p-6 rounded-xl bg-gradient-to-br ${action.color} text-white font-medium
                    flex items-center justify-between group hover:scale-[1.02] hover:shadow-lg transition-all duration-300`}
                >
                  <span>{action.label}</span>
                  <ArrowRight size={20} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </Link>
              ))}
            </div>
          </div>

          {/* Recent activity placeholder */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Senaste tidrapporter</h3>
              <div className="space-y-3">
                {[1, 2, 3].map((_, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-[var(--muted)]/50">
                    <div>
                      <p className="text-sm font-medium text-white">Acme Corp - Webbutveckling</p>
                      <p className="text-xs text-[var(--muted-foreground)]">Igår, 8 timmar</p>
                    </div>
                    <span className="badge bg-yellow-100 text-yellow-700">Inväntar</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Kommande uppgifter</h3>
              <div className="space-y-3">
                {[1, 2, 3].map((_, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-[var(--muted)]/50">
                    <div>
                      <p className="text-sm font-medium text-white">Skicka faktura till TechStart</p>
                      <p className="text-xs text-[var(--muted-foreground)]">Förfaller imorgon</p>
                    </div>
                    <span className="badge bg-red-100 text-red-700">Hög</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
