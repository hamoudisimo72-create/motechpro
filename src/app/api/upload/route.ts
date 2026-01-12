import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
    try {
        const formData = await request.formData();
        const file = formData.get("file") as File;

        if (!file) {
            return NextResponse.json({ error: "No file received." }, { status: 400 });
        }

        const buffer = await file.arrayBuffer();
        const filename = `${Date.now()}_${file.name.replaceAll(" ", "_")}`;

        // Upload to Supabase Storage
        // NOTE: Ensure you have a PUBLIC bucket named 'images' in your Supabase project
        const { data, error } = await supabase.storage
            .from('images')
            .upload(filename, buffer, {
                contentType: file.type,
                cacheControl: '3600',
                upsert: false
            });

        if (error) {
            console.error("Supabase storage error:", error);
            // If bucket doesn't exist, we should inform the user
            if (error.message.includes("bucket not found") || error.message.includes("does not exist")) {
                return NextResponse.json({
                    error: "Supabase storage bucket 'images' not found. Please create a PUBLIC bucket named 'images' in your Supabase dashboard -> Storage."
                }, { status: 404 });
            }
            if (error.message.includes("new row violates row-level security policy")) {
                return NextResponse.json({
                    error: "Permission Denied: Please set your 'images' bucket to PUBLIC and ensure it has no restrictive RLS policies."
                }, { status: 403 });
            }
            return NextResponse.json({ error: error.message }, { status: 500 });
        }

        // Get Public URL
        const { data: { publicUrl } } = supabase.storage
            .from('images')
            .getPublicUrl(filename);

        return NextResponse.json({
            success: true,
            url: publicUrl
        });

    } catch (error) {
        console.error("Upload failed:", error);
        return NextResponse.json({ error: "Upload failed." }, { status: 500 });
    }
}
