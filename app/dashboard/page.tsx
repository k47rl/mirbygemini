"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Zap, BarChart3, Clock, MoreVertical, ArrowUpRight } from "lucide-react";
import { NewSimulationDialog } from "@/components/new-simulation-dialog";
import { supabase } from "@/lib/supabase/client";

export default function Dashboard() {
  const [simulations, setSimulations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from('simulations')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (data) setSimulations(data);
      setLoading(false);
    }

    loadData();
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-black text-white p-6">
      {/* Dashboard Nav */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-zinc-500">Manage your AI swarm simulations.</p>
        </div>
        <div className="flex gap-4">
          <NewSimulationDialog />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Stats */}
        <Card className="bg-white/5 border-white/10">
          <CardHeader className="pb-2">
            <CardDescription className="text-zinc-500">Total Simulations</CardDescription>
            <CardTitle className="text-4xl font-bold">12</CardTitle>
          </CardHeader>
        </Card>
        <Card className="bg-white/5 border-white/10">
          <CardHeader className="pb-2">
            <CardDescription className="text-zinc-500">Active Swarms</CardDescription>
            <CardTitle className="text-4xl font-bold">1</CardTitle>
          </CardHeader>
        </Card>
        <Card className="bg-white/5 border-white/10 p-6 flex flex-col justify-between overflow-hidden relative group cursor-pointer border-purple-500/50">
           <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Zap className="h-24 w-24 text-purple-500" />
           </div>
           <div>
             <CardDescription className="text-purple-400 font-medium">Subscription Status</CardDescription>
             <CardTitle className="text-2xl font-bold">Enterprise Plan</CardTitle>
           </div>
           <p className="text-sm text-zinc-500 mt-2">10k Agents Limit • Priority Support</p>
        </Card>
      </div>

      {/* Main Table */}
      <Card className="bg-white/5 border-white/10 overflow-hidden">
        <CardHeader>
          <CardTitle>Recent Simulations</CardTitle>
        </CardHeader>
        <Table>
          <TableHeader className="bg-white/5">
            <TableRow className="border-white/5 hover:bg-transparent">
              <TableHead className="text-zinc-500">Name</TableHead>
              <TableHead className="text-zinc-500">Status</TableHead>
              <TableHead className="text-zinc-500">Agents</TableHead>
              <TableHead className="text-zinc-500">Created</TableHead>
              <TableHead className="text-right text-zinc-500">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-10 text-zinc-500">
                  Initializing Swarm Pulse...
                </TableCell>
              </TableRow>
            ) : simulations.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-10 text-zinc-500">
                  No simulations found. Start one to see results.
                </TableCell>
              </TableRow>
            ) : simulations.map((sim) => (
              <TableRow key={sim.id} className="border-white/5 hover:bg-white/5 transition-colors group">
                <TableCell className="font-medium flex items-center">
                  <BarChart3 className="mr-2 h-4 w-4 text-purple-500" />
                  {sim.name}
                </TableCell>
                <TableCell>
                  <Badge 
                    variant="outline" 
                    className={
                      sim.status === "completed" ? "border-green-500/50 text-green-400 bg-green-500/5" :
                      sim.status === "running" ? "border-blue-500/50 text-blue-400 bg-blue-500/5 animate-pulse" :
                      "border-red-500/50 text-red-400 bg-red-500/5"
                    }
                  >
                    {sim.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-zinc-400">{sim.agent_count?.toLocaleString()}</TableCell>
                <TableCell className="text-zinc-400 flex items-center"><Clock className="mr-2 h-3 w-3" /> {new Date(sim.created_at).toLocaleDateString()}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    {sim.status === "completed" && (
                      <Link href={`/dashboard/reports/${sim.id}`}>
                        <Button size="sm" variant="ghost" className="h-8 w-8 p-0 hover:bg-white/10">
                          <ArrowUpRight className="h-4 w-4" />
                        </Button>
                      </Link>
                    )}
                    <Button size="sm" variant="ghost" className="h-8 w-8 p-0 hover:bg-white/10">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
