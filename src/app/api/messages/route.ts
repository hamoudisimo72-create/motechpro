import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const trashMode = searchParams.get('trash') === 'true';

        let query = supabase
            .from('messages')
            .select('*')
            .order('created_at', { ascending: false });

        if (trashMode) {
            query = query.not('deleted_at', 'is', null);
        } else {
            query = query.is('deleted_at', null);
        }

        const { data, error } = await query;

        if (error) throw error;

        return NextResponse.json(data || []);
    } catch (error) {
        console.error('Supabase fetch error:', error);
        return NextResponse.json({ error: 'Failed to read messages' }, { status: 500 });
    }
}

export async function DELETE(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const id = searchParams.get('id');
        const permanent = searchParams.get('permanent') === 'true';

        if (!id) {
            return NextResponse.json({ error: 'Message ID is required' }, { status: 400 });
        }

        let error;

        if (permanent) {
            // Hard Delete
            const res = await supabase.from('messages').delete().eq('id', id);
            error = res.error;
        } else {
            // Soft Delete
            const res = await supabase
                .from('messages')
                .update({ deleted_at: new Date().toISOString() })
                .eq('id', id);
            error = res.error;
        }

        if (error) throw error;

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Failed to delete message:', error);
        return NextResponse.json({ error: 'Failed to delete message' }, { status: 500 });
    }
}


export async function POST(req: Request) {
    try {
        const body = await req.json();
        // Allow restoring with specific created_at if provided, otherwise default
        const { id, created_at, ...data } = body;

        // We don't restore ID to avoid conflict, let DB generate new ID.
        // But we try to preserve created_at.
        const payload = { ...data };
        if (created_at) payload.created_at = created_at;

        const { data: newMessage, error } = await supabase
            .from('messages')
            .insert([payload])
            .select() // return the new record
            .single();

        if (error) throw error;

        return NextResponse.json(newMessage);
    } catch (error) {
        console.error('Failed to create message:', error);
        return NextResponse.json({ error: 'Failed to create message' }, { status: 500 });
    }
}

export async function PUT(req: Request) {
    try {
        // Restore functionality
        const { searchParams } = new URL(req.url);
        const id = searchParams.get('id');
        const restore = searchParams.get('restore') === 'true';

        if (!id || !restore) {
            return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
        }

        const { error } = await supabase
            .from('messages')
            .update({ deleted_at: null })
            .eq('id', id);

        if (error) throw error;

        return NextResponse.json({ success: true });

    } catch (error) {
        console.error('Failed to restore message:', error);
        return NextResponse.json({ error: 'Failed to restore message' }, { status: 500 });
    }
}
