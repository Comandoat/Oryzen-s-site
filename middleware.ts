import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import type { Database } from './lib/database.types.generated';

export async function middleware(req: NextRequest) {
  const res = NextResponse.next();
  const supabase = createMiddlewareClient<Database>({ req, res });
  
  // Vérifier auth pour routes admin
  if (req.nextUrl.pathname.startsWith('/admin')) {
    // Exclure la page login et unauthorized
    if (req.nextUrl.pathname === '/admin/login' || req.nextUrl.pathname === '/admin/unauthorized') {
      return res;
    }
    
    console.log('🔐 Middleware: Checking auth for', req.nextUrl.pathname);
    
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      console.log('❌ No session found, redirecting to login');
      return NextResponse.redirect(new URL('/admin/login', req.url));
    }
    
    console.log('✅ Session found for user:', session.user.email);
    
    // Vérifier si utilisateur est admin
    const { data: adminProfile, error } = await supabase
      .from('admin_profiles')
      .select('role')
      .eq('id', session.user.id)
      .single();
      
    if (error) {
      console.error('❌ Error fetching admin profile:', error.message, 'Code:', error.code);
    }
    
    if (error || !adminProfile) {
      // Si profil n'existe pas, tentative de création via trigger
      // Si vraiment pas admin, rediriger vers unauthorized
      console.warn('⚠️  Admin profile not found for user:', session.user.id);
      
      // Attendre un peu au cas où le trigger n'aurait pas encore créé le profil
      if (!adminProfile) {
        console.log('⏳ Retrying in 500ms...');
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Réessayer
        const { data: retryProfile, error: retryError } = await supabase
          .from('admin_profiles')
          .select('role')
          .eq('id', session.user.id)
          .single();
          
        if (retryError) {
          console.error('❌ Retry error:', retryError.message);
        }
        
        if (!retryProfile) {
          console.log('❌ Still no profile after retry, redirecting to unauthorized');
          return NextResponse.redirect(new URL('/admin/unauthorized', req.url));
        } else {
          console.log('✅ Profile found on retry, role:', (retryProfile as any).role);
        }
      }
    } else {
      console.log('✅ Admin profile found, role:', (adminProfile as any).role);
    }
    
    // Logger accès admin (non-bloquant)
    logAdminAccess(supabase, session.user.id, req).catch(console.error);
  }
  
  return res;
}

async function logAdminAccess(
  supabase: any,
  adminId: string,
  req: NextRequest
) {
  const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown';
  const userAgent = req.headers.get('user-agent') || 'unknown';
  
  await supabase.from('admin_login_logs').insert({
    admin_id: adminId,
    ip_address: ip,
    user_agent: userAgent,
    login_method: 'session',
    success: true
  });
}

export const config = {
  matcher: ['/admin/:path*']
};
