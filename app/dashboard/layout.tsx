import Link from "next/link";
import { Zap, LayoutDashboard, Settings, LogOut, CreditCard } from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-black text-white overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 flex flex-col hidden md:flex">
        <div className="p-6">
          <Link href="/" className="flex items-center gap-2 group">
            <Zap className="h-6 w-6 text-purple-500 group-hover:scale-110 transition-transform" />
            <span className="text-xl font-bold tracking-tighter">MiroFish</span>
          </Link>
        </div>
        <nav className="flex-1 px-4 space-y-2 mt-4">
          <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2 text-zinc-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
            <LayoutDashboard className="h-5 w-5 text-purple-500" />
            Dashboard
          </Link>
          <Link href="/dashboard/billing" className="flex items-center gap-3 px-3 py-2 text-zinc-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
            <CreditCard className="h-5 w-5 text-purple-500" />
            Billing
          </Link>
          <Link href="/dashboard/settings" className="flex items-center gap-3 px-3 py-2 text-zinc-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
            <Settings className="h-5 w-5 text-purple-500" />
            Settings
          </Link>
        </nav>
        <div className="p-4 border-t border-white/5">
          <button className="flex items-center gap-3 px-3 py-2 w-full text-zinc-500 hover:text-red-400 transition-colors">
            <LogOut className="h-5 w-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
