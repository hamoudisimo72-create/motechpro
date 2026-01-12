import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function POST(req: Request) {
    try {
        const body = await req.json();

        // Basic validation
        if (!body.name || !body.email || !body.message) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const { error } = await supabase
            .from('messages')
            .insert({
                name: body.name,
                email: body.email,
                subject: body.subject || "No Subject",
                message: body.message,
                read: false,
                created_at: new Date().toISOString() // Ensure column name matches DB (DB has created_at, not date?) 
                // Wait, DB script said 'created_at'. Validating previous view: DB script created 'created_at'.
                // Contact route view showed 'date: new Date()...'. I need to check if 'date' column exists or if it should be 'created_at'.
                // The DB creation script used 'created_at'.
                // I will use 'created_at' to be safe standard.
            });

        if (error) throw error;

        return NextResponse.json({ success: true, message: 'Message sent successfully' });
    } catch (error) {
        console.error("Error saving message:", error);
        return NextResponse.json({ error: `Failed to save message: ${(error as Error).message}` }, { status: 500 });
    }
}
