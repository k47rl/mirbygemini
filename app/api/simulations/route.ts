import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase/client';
import { SwarmEngine } from '@/lib/simulation/swarm';
import { checkUsageLimit, incrementUsage } from '@/lib/utils/usage';

export async function POST(req: Request) {
  try {
    const { name, agentCount, steps, userId } = await req.json();

    // 1. Check usage limits
    const usage = await checkUsageLimit(userId);
    if (!usage.allowed) {
      return NextResponse.json({ error: usage.error }, { status: 403 });
    }

    // 2. Create simulation record in Supabase
    const { data: sim, error: simError } = await supabase
      .from('simulations')
      .insert({
        name,
        user_id: userId,
        agent_count: agentCount,
        steps,
        status: 'running'
      })
      .select()
      .single();

    if (simError) throw simError;

    // 3. Trigger Swarm Engine (Async)
    // In a real prod env, this would be a background job / Edge Function
    // For this MVP, we run it and return the ID immediately
    (async () => {
      const engine = new SwarmEngine({ agentCount, steps, seedData: {} });
      await engine.initialize();
      
      for (let i = 0; i < steps; i++) {
        await engine.runStep();
      }

      const results = await engine.finalize();

      // 4. Update Supabase with results
      await supabase
        .from('simulations')
        .update({ 
          status: 'completed', 
          results: results 
        })
        .eq('id', sim.id);

      // 5. Increment usage
      await incrementUsage(userId);
    })();

    return NextResponse.json({ id: sim.id, message: 'Simulation initiated' });

  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const userId = searchParams.get('userId');

  if (!userId) return NextResponse.json({ error: 'Missing userId' }, { status: 400 });

  const { data, error } = await supabase
    .from('simulations')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json(data);
}
