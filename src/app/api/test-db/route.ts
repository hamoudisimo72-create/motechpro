import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const { data, error } = await supabase.from('site_content').select('*').limit(1);

        if (error) {
            return NextResponse.json({
                status: 'Error',
                message: error.message,
                details: error,
                code: error.code
            }, { status: 500 });
        }

        return NextResponse.json({
            status: 'Success',
            data,
            message: 'Connected to Supabase successfully',
            config: {
                hasUrl: !!process.env.NEXT_PUBLIC_SUPABASE_URL,
                hasAnonKey: !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
                hasDefaultKey: !!process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY,
                usingKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? 'Anon Key' : 'Default Key'
            }
        });
    } catch (err: any) {
        return NextResponse.json({
            status: 'Exception',
            message: err.message,
            stack: err.stack
        }, { status: 500 });
    }
}
