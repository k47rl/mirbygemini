"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { supabase } from "@/lib/supabase/client";
import { Zap, Loader2, Mail } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/dashboard`,
      },
    });

    if (error) {
      alert(error.message);
    } else {
      setSent(true);
    }
    setLoading(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-black p-4">
      <Card className="w-full max-w-md bg-zinc-950 border-white/10 text-white">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Zap className="h-10 w-10 text-purple-500" />
          </div>
          <CardTitle className="text-2xl">MiroFish SaaS</CardTitle>
          <CardDescription className="text-zinc-500">Sign in to your swarm engine.</CardDescription>
        </CardHeader>
        {sent ? (
          <CardContent className="text-center py-8 space-y-4">
            <Mail className="h-12 w-12 text-purple-500 mx-auto animate-bounce" />
            <div className="space-y-2">
              <h3 className="text-xl font-bold">Check your inbox</h3>
              <p className="text-zinc-500 text-sm">We've sent a magic link to <span className="text-white">{email}</span></p>
            </div>
            <Button variant="outline" onClick={() => setSent(false)} className="mt-4 border-white/10 hover:bg-white/5">
              Back to Login
            </Button>
          </CardContent>
        ) : (
          <form onSubmit={handleLogin}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-400">Email Address</label>
                <Input 
                  type="email" 
                  placeholder="founder@example.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                  className="bg-white/5 border-white/10 text-white"
                />
              </div>
              <Button 
                type="submit" 
                className="w-full bg-purple-600 hover:bg-purple-700 text-white py-6"
                disabled={loading}
              >
                {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : "Receive Magic Link"}
              </Button>
            </CardContent>
          </form>
        )}
        <CardFooter className="flex justify-between items-center text-xs text-zinc-600">
          <p>© 2026 MiroFish SaaS</p>
          <Link href="/" className="hover:text-white transition-colors">Back to Home</Link>
        </CardFooter>
      </Card>
    </div>
  );
}
