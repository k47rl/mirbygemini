import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, BarChart3, Users, Zap, ShieldCheck } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-black text-white selection:bg-purple-500/30">
      {/* Navigation */}
      <header className="px-4 lg:px-6 h-16 flex items-center border-b border-white/5 sticky top-0 z-50 bg-black/50 backdrop-blur-md">
        <Link className="flex items-center justify-center group" href="#">
          <Zap className="h-6 w-6 text-purple-500 group-hover:scale-110 transition-transform" />
          <span className="ml-2 text-xl font-bold tracking-tighter">MiroFish</span>
          <Badge variant="outline" className="ml-2 border-purple-500/50 text-purple-400">SaaS</Badge>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6 items-center">
          <Link className="text-sm font-medium hover:text-purple-400 transition-colors" href="#features">
            Features
          </Link>
          <Link className="text-sm font-medium hover:text-purple-400 transition-colors" href="#pricing">
            Pricing
          </Link>
          <Link href="/login">
            <Button size="sm" variant="outline" className="border-white/10 hover:bg-white/5">
              Login
            </Button>
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-purple-500/10 via-transparent to-transparent pointer-events-none" />
          <div className="container px-4 md:px-6 relative">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none">
                  AI Swarm Predicts Your <br />
                  <span className="gradient-text">Next Market Move.</span>
                </h1>
                <p className="mx-auto max-w-[700px] text-zinc-400 md:text-xl lg:text-2xl mt-4">
                  Run 10,000+ autonomous AI agents to simulate market behavior. 
                  Get high-fidelity predictions in under 60 seconds.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <Link href="/dashboard">
                  <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white rounded-full px-8 h-12 text-lg">
                    Launch Simulation <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="rounded-full px-8 h-12 text-lg border-white/10 hover:bg-white/5">
                  View Live Demo
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-zinc-950/50">
          <div className="container px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Massive AI Swarms",
                  desc: "Deploy up to 10k agents with distinct personas and memory.",
                  icon: Users,
                },
                {
                  title: "Async Simulation",
                  desc: "Parallel processing allows complex simulations in minutes.",
                  icon: Zap,
                },
                {
                  title: "Visual Reports",
                  desc: "Beautiful charts and confidence scores for instant decision making.",
                  icon: BarChart3,
                }
              ].map((f, i) => (
                <Card key={i} className="p-6 bg-white/5 border-white/10 hover:border-purple-500/50 transition-colors group">
                  <div className="rounded-full bg-purple-500/10 w-12 h-12 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <f.icon className="h-6 w-6 text-purple-500" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{f.title}</h3>
                  <p className="text-zinc-400">{f.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="w-full py-12 md:py-24 lg:py-32 border-t border-white/5">
          <div className="container px-4 md:px-6 text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl mb-12">Simple, Scaleable Pricing</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {/* Basic Plan */}
              <Card className="p-8 bg-white/5 border-white/10 text-left relative overflow-hidden group">
                <h3 className="text-2xl font-bold">Basic</h3>
                <div className="mt-4 flex items-baseline">
                  <span className="text-4xl font-extrabold">$19</span>
                  <span className="ml-1 text-zinc-500">/mo</span>
                </div>
                <ul className="mt-8 space-y-4 text-zinc-400">
                  <li className="flex items-center"><ShieldCheck className="mr-2 h-4 w-4 text-purple-500" /> 10 Simulations / month</li>
                  <li className="flex items-center"><ShieldCheck className="mr-2 h-4 w-4 text-purple-500" /> Up to 100 Agents / run</li>
                  <li className="flex items-center"><ShieldCheck className="mr-2 h-4 w-4 text-purple-500" /> Standard Support</li>
                </ul>
                <Button className="w-full mt-8 bg-white text-black hover:bg-zinc-200">Get Started</Button>
              </Card>

              {/* Enterprise Plan */}
              <Card className="p-8 bg-purple-600/10 border-purple-500 text-left relative overflow-hidden group">
                <div className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 bg-purple-500 px-10 py-2 rotate-45 text-xs font-bold uppercase tracking-widest">Popular</div>
                <h3 className="text-2xl font-bold">Enterprise</h3>
                <div className="mt-4 flex items-baseline">
                  <span className="text-4xl font-extrabold">$99</span>
                  <span className="ml-1 text-zinc-500">/mo</span>
                </div>
                <ul className="mt-8 space-y-4 text-zinc-300">
                  <li className="flex items-center"><ShieldCheck className="mr-2 h-4 w-4 text-purple-400" /> Unlimited Simulations</li>
                  <li className="flex items-center"><ShieldCheck className="mr-2 h-4 w-4 text-purple-400" /> Up to 10,000 Agents / run</li>
                  <li className="flex items-center"><ShieldCheck className="mr-2 h-4 w-4 text-purple-400" /> Priority Compute</li>
                  <li className="flex items-center"><ShieldCheck className="mr-2 h-4 w-4 text-purple-400" /> Custom Report White-label</li>
                </ul>
                <Button className="w-full mt-8 bg-purple-600 hover:bg-purple-700 text-white">Go Pro</Button>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full py-6 border-t border-white/5 bg-black">
        <div className="container px-4 md:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-500">
            © 2026 MiroFish SaaS. Built for speed.
          </p>
          <div className="flex gap-4">
            <Link className="text-xs text-zinc-500 hover:text-white" href="#">Privacy</Link>
            <Link className="text-xs text-zinc-500 hover:text-white" href="#">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
