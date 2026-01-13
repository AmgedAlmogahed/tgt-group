import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
    console.warn('Supabase credentials not configured. CMS will run in local-only mode.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// ============= AUTH FUNCTIONS =============

// Sign in with email and password
export const signIn = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });

    if (error) {
        console.error('Sign in error:', error.message);
        return { success: false, error: error.message };
    }

    console.log('✅ Signed in successfully:', data.user?.email);
    return { success: true };
};

// Sign out
export const signOut = async (): Promise<void> => {
    const { error } = await supabase.auth.signOut();
    if (error) {
        console.error('Sign out error:', error.message);
    } else {
        console.log('✅ Signed out successfully');
    }
};

// Get current user
export const getCurrentUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    return user;
};

// Listen for auth state changes
export const onAuthStateChange = (callback: (user: any) => void) => {
    return supabase.auth.onAuthStateChange((event, session) => {
        callback(session?.user || null);
    });
};

// Helper to upload image to Supabase Storage
export const uploadImage = async (file: File, path: string): Promise<string | null> => {
    // Check if Supabase is configured
    if (!supabaseUrl || !supabaseAnonKey) {
        console.warn('⚠️ Supabase not configured. Image will be stored as Base64.');
        return null;
    }

    // Debug: Check current session
    const { data: { session } } = await supabase.auth.getSession();
    console.log('🔐 Auth Debug:');
    console.log('   Session exists:', !!session);
    console.log('   User:', session?.user?.email || 'NOT AUTHENTICATED');
    console.log('   Access Token:', session?.access_token ? 'Present (' + session.access_token.substring(0, 20) + '...)' : 'MISSING');

    if (!session) {
        console.error('❌ No active session! User must be logged in to upload.');
        console.info('   💡 Try logging out and logging back in.');
        return null;
    }

    const fileExt = file.name.split('.').pop();
    const fileName = `${path}_${Date.now()}.${fileExt}`;

    console.log('📤 Attempting to upload to Supabase Storage...');
    console.log('   Bucket: images');
    console.log('   File:', fileName);

    const { data, error } = await supabase.storage
        .from('images')
        .upload(fileName, file, {
            cacheControl: '3600',
            upsert: true
        });

    if (error) {
        console.error('❌ Supabase Storage upload failed:');
        console.error('   Error Code:', error.message);
        console.error('   Full Error:', error);
        console.warn('   Falling back to Base64 encoding...');
        console.info('   💡 Possible fixes:');
        console.info('      1. Make sure bucket "images" exists in Supabase Storage');
        console.info('      2. Set bucket to PUBLIC in Supabase dashboard');
        console.info('      3. Check RLS policies - should have INSERT policy for "authenticated" role');
        console.info('      4. Policy WITH CHECK should be: bucket_id = \'images\'');
        return null;
    }

    console.log('✅ Upload successful! File path:', data.path);

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
        .from('images')
        .getPublicUrl(data.path);

    console.log('🔗 Public URL:', publicUrl);
    return publicUrl;
};

// Helper to save content to database
export const saveContent = async (lang: string, data: any): Promise<boolean> => {
    const { error } = await supabase
        .from('content')
        .upsert({ lang, data, updated_at: new Date().toISOString() }, { onConflict: 'lang' });

    if (error) {
        console.error('Save error:', error);
        return false;
    }
    return true;
};

// Helper to fetch content from database
export const fetchContent = async (lang: string): Promise<any | null> => {
    const { data, error } = await supabase
        .from('content')
        .select('data')
        .eq('lang', lang)
        .single();

    if (error) {
        if (error.code !== 'PGRST116') { // Not a "no rows" error
            console.error('Fetch error:', error);
        }
        return null;
    }
    return data?.data || null;
};
