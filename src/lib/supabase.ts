import { createClient, SupabaseClient } from '@supabase/supabase-js';

let cachedClient: SupabaseClient | null = null;
let cachedUrl = '';
let cachedKey = '';

export function getSupabaseClient(url?: string, key?: string): SupabaseClient | null {
  const envUrl = typeof import.meta !== 'undefined' && (import.meta as any).env ? (import.meta as any).env.VITE_SUPABASE_URL : '';
  const envKey = typeof import.meta !== 'undefined' && (import.meta as any).env ? (import.meta as any).env.VITE_SUPABASE_ANON_KEY : '';
  const finalUrl = url || envUrl || '';
  const finalKey = key || envKey || '';

  if (!finalUrl || !finalKey) {
    return null;
  }

  if (cachedClient && cachedUrl === finalUrl && cachedKey === finalKey) {
    return cachedClient;
  }

  try {
    cachedClient = createClient(finalUrl, finalKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true
      }
    });
    cachedUrl = finalUrl;
    cachedKey = finalKey;
    return cachedClient;
  } catch (err) {
    console.warn('Could not initialize Supabase client:', err);
    return null;
  }
}

export async function testSupabaseConnection(url: string, key: string): Promise<{ success: boolean; message: string }> {
  try {
    if (!url || !key) {
      return { success: false, message: 'URL and Anon Key are required.' };
    }
    const client = createClient(url, key);
    // Simple ping to verify auth/health
    const { error } = await client.from('ascend_settings').select('count', { count: 'exact', head: true });
    
    if (error && error.code !== 'PGRST116' && error.code !== '42P01') {
      // 42P01 means table does not exist yet (which is fine, credentials are valid!)
      if (error.message.includes('relation "ascend_settings" does not exist') || error.code === '42P01') {
        return { 
          success: true, 
          message: 'Connected to Supabase! (Database tables not yet created — run the provided SQL migration in Supabase SQL Editor).' 
        };
      }
      return { success: false, message: error.message || 'Connection failed' };
    }

    return { success: true, message: 'Connected to Supabase database successfully!' };
  } catch (err: any) {
    return { success: false, message: err?.message || 'Failed to connect to Supabase endpoint.' };
  }
}
