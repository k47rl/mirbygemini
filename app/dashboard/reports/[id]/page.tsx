"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { useParams } from "next/navigation";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import { ArrowLeft, Share2, Download, TrendingUp, AlertCircle, Info } from "lucide-react";
import Link from "next/link";

export default function PredictionReport() {
  const params = useParams();
  const [simulation, setSimulation] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const { data, error } = await supabase
        .from('simulations')
        .select('*')
        .eq('id', params.id)
        .single();

      if (data) setSimulation(data);
      setLoading(false);
    }
    loadData();
  }, [params.id]);

  if (loading) return <div className="min-h-screen bg-black flex items-center justify-center text-white font-bold tracking-tighter">Initializing Swarm Analysis...</div>;
  if (!simulation) return <div className="min-h-screen bg-black flex items-center justify-center text-white">Simulation not found.</div>;

  const results = simulation.results || {};
  const history = results.history || [];
  const distribution = results.distribution || {};

  const chartData = history.map((h: any) => ({
    name: `Step ${h.step}`,
    value: parseFloat((h.sentiment * 1000).toFixed(0)), 
    volatility: h.volatility
  }));

  const personaData = Object.entries(distribution).map(([name, value]) => ({
    name,
    value
  }));

  return (
    <div className="flex flex-col min-h-screen bg-black text-white p-6 pb-24">
      <div className="max-w-5xl mx-auto w-full">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm" className="hover:bg-white/10">
                <ArrowLeft className="h-4 w-4 mr-2" /> Back
              </Button>
            </Link>
            <h1 className="text-3xl font-bold tracking-tight">{simulation.name}</h1>
            <Badge className={simulation.status === 'completed' ? "bg-green-500/10 text-green-400 border-green-500/50" : "bg-blue-500/10 text-blue-400"}>
              {simulation.status === 'completed' ? 'High Confidence' : 'Processing'}
            </Badge>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="border-white/10 hover:bg-white/5">
              <Share2 className="h-4 w-4 mr-2" /> Share
            </Button>
            <Button variant="outline" size="sm" className="border-white/10 hover:bg-white/5">
              <Download className="h-4 w-4 mr-2" /> Export
            </Button>
          </div>
        </div>

        {/* Hero Result */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-purple-600/10 border-purple-500 p-6 flex flex-col justify-center text-center">
            <p className="text-purple-400 text-sm font-medium uppercase tracking-widest mb-1">Confidence Score</p>
            <h2 className="text-6xl font-black gradient-text">{results.confidence || 0}%</h2>
          </Card>
          <Card className="bg-white/5 border-white/10 p-6 flex flex-col justify-center text-center">
            <p className="text-zinc-500 text-sm font-medium uppercase tracking-widest mb-1">Trend Direction</p>
            <div className="flex items-center justify-center text-green-400 font-bold text-4xl">
              <TrendingUp className="mr-2 h-8 w-8" /> {results.trend || 'Neutral'}
            </div>
          </Card>
          <Card className="bg-white/5 border-white/10 p-6 flex flex-col justify-center">
            <p className="text-zinc-500 text-sm font-medium uppercase tracking-widest mb-1">Simulation Scale</p>
            <p className="text-xl font-medium">{simulation.agent_count} AI Agents • {simulation.steps} steps</p>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card className="bg-white/5 border-white/10 p-6">
            <CardHeader className="px-0 pt-0">
              <CardTitle className="text-lg">Swarm Intelligence Signal</CardTitle>
              <CardDescription>Aggregation of {simulation.agent_count} agent decisions across {simulation.steps} steps.</CardDescription>
            </CardHeader>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="name" stroke="#666" fontSize={10} />
                  <YAxis stroke="#666" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: "#000", border: "1px solid #333" }}
                    itemStyle={{ color: "#a855f7" }}
                  />
                  <Line type="monotone" dataKey="value" stroke="#a855f7" strokeWidth={3} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="bg-white/5 border-white/10 p-6">
            <CardHeader className="px-0 pt-0">
              <CardTitle className="text-lg">Persona Distribution</CardTitle>
              <CardDescription>Breakdown of agent outlook by demographic group.</CardDescription>
            </CardHeader>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={personaData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="name" stroke="#666" fontSize={12} />
                  <YAxis stroke="#666" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: "#000", border: "1px solid #333" }}
                    itemStyle={{ color: "#ec4899" }}
                  />
                  <Bar dataKey="value" fill="#ec4899" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Textual Analysis */}
        <Card className="bg-white/5 border-white/10 p-8 space-y-4">
          <h2 className="text-2xl font-bold flex items-center">
            <AlertCircle className="mr-2 h-6 w-6 text-purple-500" /> Swarm Logic Summary
          </h2>
          <div className="space-y-4 text-zinc-400 leading-relaxed text-lg">
            <p>
              {results.summary}
            </p>
            <div className="p-4 bg-purple-500/5 border border-purple-500/20 rounded-lg flex items-start gap-3">
              <Info className="h-5 w-5 text-purple-400 mt-1 shrink-0" />
              <p className="text-sm text-purple-300">
                <strong>Founder Logic:</strong> This swarm result implies that the current market outlook is {results.trend?.toLowerCase()}. The simulation suggests a {results.confidence}% probability of trend continuation within the next {simulation.steps} cycles.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
