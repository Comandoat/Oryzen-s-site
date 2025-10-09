import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import type { Database } from '@/lib/database.types.generated';

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get('code');
  const error = requestUrl.searchParams.get('error');

  // Si erreur OAuth, rediriger vers login avec message
  if (error) {
    console.error('❌ OAuth callback error:', error);
    const errorDescription = requestUrl.searchParams.get('error_description');
    console.error('Error description:', errorDescription);
    return NextResponse.redirect(new URL('/admin/login?error=' + error, request.url));
  }

  if (code) {
    const cookieStore = cookies();
    const supabase = createRouteHandlerClient<Database>({ cookies: () => cookieStore });
    
    try {
      // Échanger le code OAuth contre une session
      console.log('🔄 Exchanging code for session...');
      const { data, error: sessionError } = await supabase.auth.exchangeCodeForSession(code);
      
      if (sessionError) {
        console.error('❌ Session exchange error:', sessionError);
        return NextResponse.redirect(new URL('/admin/login?error=session_failed', request.url));
      }
      
      console.log('✅ Session created for user:', data.user?.email);
      
      // Attendre que le trigger crée le profil admin
      console.log('⏳ Waiting for trigger to create admin profile...');
      await new Promise(resolve => setTimeout(resolve, 1500)); // Augmenté à 1.5s
      
      // Vérifier que le profil admin existe
      const { data: profile, error: profileError } = await supabase
        .from('admin_profiles')
        .select('id, email, role')
        .eq('id', data.user.id)
        .single();
      
      if (profileError || !profile) {
        console.error('❌ Admin profile not found:', profileError);
        console.log('User ID:', data.user.id);
        // Rediriger quand même, le middleware gérera
      } else {
        console.log('✅ Admin profile found:', (profile as any).email, 'role:', (profile as any).role);
      }
      
    } catch (error) {
      console.error('❌ Callback error:', error);
      return NextResponse.redirect(new URL('/admin/login?error=callback_failed', request.url));
    }
  }

  // Rediriger vers le dashboard (le middleware vérifiera l'auth)
  console.log('➡️ Redirecting to dashboard...');
  return NextResponse.redirect(new URL('/admin/dashboard', request.url));
}
