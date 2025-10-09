-- Script de diagnostic : Tester flux authentification complet
-- À exécuter dans Supabase SQL Editor

-- 1. Vérifier votre profil admin existe
SELECT 
    '=== VOTRE PROFIL ADMIN ===' AS section,
    id,
    email,
    full_name,
    role,
    created_at,
    last_login,
    login_count
FROM admin_profiles
WHERE email = 'antoine.capuccio@gmail.com';

-- 2. Vérifier policies RLS SELECT
SELECT 
    '=== POLICIES SELECT ===' AS section,
    policyname AS policy_name,
    array_to_string(roles, ', ') AS roles,
    CASE 
        WHEN qual = '(id = auth.uid())' THEN '✅ Propre profil (OK)'
        WHEN qual LIKE '%EXISTS%admin_profiles%' THEN '⚠️ Circulaire mais OK avec policy propre profil'
        WHEN qual = 'true' THEN '✅ Bypass complet'
        ELSE '❓ Autre condition'
    END AS check_type
FROM pg_policies
WHERE tablename = 'admin_profiles' 
  AND cmd IN ('SELECT', 'ALL')
ORDER BY policyname;

-- 3. Vérifier user dans auth.users
SELECT 
    '=== USER AUTH ===' AS section,
    id,
    email,
    email_confirmed_at IS NOT NULL AS email_confirmed,
    created_at,
    last_sign_in_at
FROM auth.users
WHERE email = 'antoine.capuccio@gmail.com';

-- 4. Test RLS : Simuler SELECT comme ferait middleware (en tant qu'authenticated)
-- NOTE: Cette requête teste avec role postgres (pas authenticated)
-- Pour tester vraiment, il faudrait se connecter avec le token user

DO $$
DECLARE
    your_user_id uuid;
    profile_found boolean;
BEGIN
    -- Récupérer votre ID
    SELECT id INTO your_user_id
    FROM auth.users
    WHERE email = 'antoine.capuccio@gmail.com';
    
    IF your_user_id IS NULL THEN
        RAISE NOTICE '❌ User not found in auth.users';
        RETURN;
    END IF;
    
    RAISE NOTICE 'User ID: %', your_user_id;
    
    -- Tester si profil accessible (avec role postgres, donc devrait marcher)
    SELECT EXISTS(
        SELECT 1 FROM admin_profiles WHERE id = your_user_id
    ) INTO profile_found;
    
    IF profile_found THEN
        RAISE NOTICE '✅ Profil exists et accessible (role postgres)';
    ELSE
        RAISE NOTICE '❌ Profil not accessible';
    END IF;
END $$;

-- 5. Vérifier trigger actif
SELECT 
    '=== TRIGGER STATUS ===' AS section,
    t.tgname AS trigger_name,
    CASE t.tgenabled 
        WHEN 'O' THEN '✅ ENABLED' 
        ELSE '❌ DISABLED' 
    END AS status,
    c.relname AS on_table
FROM pg_trigger t
JOIN pg_class c ON t.tgrelid = c.oid
WHERE t.tgname = 'on_auth_user_created';

-- 6. Résumé configuration
SELECT 
    '=== RÉSUMÉ ===' AS section,
    (SELECT COUNT(*) FROM admin_profiles WHERE email = 'antoine.capuccio@gmail.com') AS profils_count,
    (SELECT COUNT(*) FROM pg_policies WHERE tablename = 'admin_profiles' AND cmd IN ('SELECT', 'ALL') AND 'authenticated' = ANY(roles)) AS select_policies_count,
    (SELECT COUNT(*) FROM pg_policies WHERE tablename = 'admin_profiles' AND cmd = 'INSERT') AS insert_policies_count,
    (SELECT CASE tgenabled WHEN 'O' THEN 'ENABLED' ELSE 'DISABLED' END FROM pg_trigger WHERE tgname = 'on_auth_user_created') AS trigger_status;
