import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
    console.warn('Supabase credentials not configured. CMS will run in local-only mode.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Helper to upload image to Supabase Storage
export const uploadImage = async (file: File, path: string): Promise<string | null> => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${path}_${Date.now()}.${fileExt}`;

    const { data, error } = await supabase.storage
        .from('images')
        .upload(fileName, file, {
            cacheControl: '3600',
            upsert: true
        });

    if (error) {
        console.error('Upload error:', error);
        return null;
    }

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
        .from('images')
        .getPublicUrl(data.path);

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
