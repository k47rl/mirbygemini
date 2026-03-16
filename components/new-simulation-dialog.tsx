"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Upload, Zap, Loader2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";

import { supabase } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export function NewSimulationDialog() {
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [name, setName] = useState("");
  const [agents, setAgents] = useState(100);
  const [steps, setSteps] = useState(24);
  const router = useRouter();

  const handleRun = async () => {
    setLoading(true);
    setProgress(10);

    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      alert("Please login to run simulations");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/simulations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          agentCount: agents,
          steps,
          userId: user.id
        }),
      });

      const result = await response.json();
      
      if (!response.ok) throw new Error(result.error);

      // Dummy progress for "wow" effect while it initiates
      for (let i = 20; i <= 100; i += 20) {
        setProgress(i);
        await new Promise(r => setTimeout(r, 200));
      }

      router.refresh();
      // Close dialog or reset state would be nice, but for MVP this works
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
      setProgress(0);
    }
  };

  return (
    <Dialog>
      <DialogTrigger>
        <Button className="bg-purple-600 hover:bg-purple-700 text-white rounded-full">
          <Plus className="mr-2 h-4 w-4" /> New Simulation
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-zinc-950 border-white/10 text-white sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold flex items-center">
            <Zap className="mr-2 h-5 w-5 text-purple-500" /> Configure Swarm
          </DialogTitle>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Simulation Name</Label>
            <Input 
              id="name" 
              placeholder="e.g. Q4 Market Sentiment" 
              className="bg-white/5 border-white/10" 
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="agents">Agent Count</Label>
              <Input 
                id="agents" 
                type="number" 
                defaultValue={100} 
                className="bg-white/5 border-white/10" 
                value={agents}
                onChange={(e) => setAgents(parseInt(e.target.value))}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="steps">Simulation Steps</Label>
              <Input 
                id="steps" 
                type="number" 
                defaultValue={24} 
                className="bg-white/5 border-white/10" 
                value={steps}
                onChange={(e) => setSteps(parseInt(e.target.value))}
              />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="dataset">Seed Dataset (CSV/JSON)</Label>
            <div className="border-2 border-dashed border-white/10 rounded-lg p-8 text-center hover:border-purple-500/50 transition-colors cursor-pointer group">
              <Upload className="h-8 w-8 text-zinc-500 mx-auto mb-2 group-hover:text-purple-500 transition-colors" />
              <p className="text-sm text-zinc-500">Drag and drop or click to upload</p>
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="context">Additional Context</Label>
            <Textarea 
              id="context" 
              placeholder="Inject specific market events or news into the swarm..." 
              className="bg-white/5 border-white/10 min-h-[100px]"
            />
          </div>
        </div>
        {loading && (
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-zinc-500">
              <span>Running simulation...</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} className="h-1 bg-white/5" />
          </div>
        )}
        <DialogFooter>
          <Button 
            onClick={handleRun} 
            disabled={loading}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-6 text-lg font-bold"
          >
            {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : "Initiate Swarm Pulse"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
