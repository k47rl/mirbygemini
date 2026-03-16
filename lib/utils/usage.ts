import { supabase } from '@/lib/supabase/client';

export async function checkUsageLimit(userId: string) {
  const { data: profile, error } = await supabase
    .from('profiles')
    .select('usage_count, usage_limit, plan')
    .eq('id', userId)
    .single();

  if (error || !profile) return { allowed: false, error: 'Profile not found' };

  if (profile.usage_count >= profile.usage_limit) {
    return { allowed: false, error: 'Usage limit reached. Please upgrade your plan.' };
  }

  return { allowed: true, plan: profile.plan };
}

export async function incrementUsage(userId: string) {
  const { data: profile } = await supabase
    .from('profiles')
    .select('usage_count')
    .eq('id', userId)
    .single();

  if (profile) {
    await supabase
      .from('profiles')
      .update({ usage_count: profile.usage_count + 1 })
      .eq('id', userId);
  }
}
