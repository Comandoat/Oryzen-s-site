import { createClient } from '@supabase/supabase-js';
import type { Database } from './database.types.generated';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

if (!supabaseUrl || !supabaseServiceKey) {
  throw new Error('Missing Supabase environment variables');
}

// Client admin avec service role key (accès complet backend)
export const supabaseAdmin = createClient<Database>(
  supabaseUrl,
  supabaseServiceKey,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
);

// Helper pour logger actions admin
export async function logAdminAction(
  adminId: string,
  action: string,
  metadata?: Record<string, unknown>
) {
  try {
    await supabaseAdmin.from('admin_login_logs').insert({
      admin_id: adminId,
      login_method: 'action',
      success: true,
      location_data: metadata as any
    });
  } catch (error) {
    console.error('Failed to log admin action:', error);
  }
}

// Helper pour vérifier si user est admin
export async function isAdmin(userId: string): Promise<boolean> {
  try {
    const { data, error } = await supabaseAdmin
      .from('admin_profiles')
      .select('id, role')
      .eq('id', userId)
      .single();

    if (error || !data) return false;
    return ['admin', 'super_admin'].includes(data.role || '');
  } catch {
    return false;
  }
}

// Helper pour vérifier si user est super admin
export async function isSuperAdmin(userId: string): Promise<boolean> {
  try {
    const { data, error } = await supabaseAdmin
      .from('admin_profiles')
      .select('role')
      .eq('id', userId)
      .single();

    if (error || !data) return false;
    return data.role === 'super_admin';
  } catch {
    return false;
  }
}
