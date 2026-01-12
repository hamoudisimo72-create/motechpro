import localContent from "@/data/content.json";
import { supabase } from "@/lib/supabase";

export async function getContent() {
    try {
        const { data, error } = await supabase
            .from('site_content')
            .select('content')
            .eq('key', 'main_content')
            .single();

        if (error || !data) {
            console.warn('Supabase fetch failed or empty, falling back to local:', error);
            return { ...localContent, _source: 'local' };
        }

        // Hybrid Strategy:
        return {
            ...localContent,
            ...data.content,
            archive: data.content?.archive || { services: [], projects: [], messages: [], socialMedia: [] },
            _source: 'cloud' // Flag for the admin panel
        };

    } catch (error) {
        console.error("Unexpected error fetching content", error);
        return { ...localContent, _source: 'local' };
    }
}
