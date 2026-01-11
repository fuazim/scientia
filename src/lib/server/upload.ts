import { getSupabaseAdmin } from './supabase.server.js';

const BUCKET_NAME = 'media';

export interface UploadResult {
    path: string;
    publicUrl: string;
}

/**
 * Upload a file to Supabase Storage.
 */
export async function uploadFile(
    file: File,
    folder: string = 'uploads'
): Promise<UploadResult> {
    const supabase = getSupabaseAdmin();

    // Generate unique filename
    const ext = file.name.split('.').pop();
    const timestamp = Date.now();
    const randomString = Math.random().toString(36).substring(2, 8);
    const filename = `${folder}/${timestamp}-${randomString}.${ext}`;

    // Convert File to ArrayBuffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = new Uint8Array(arrayBuffer);

    // Upload to Supabase Storage
    const { data, error } = await supabase.storage
        .from(BUCKET_NAME)
        .upload(filename, buffer, {
            contentType: file.type,
            upsert: false
        });

    if (error) {
        throw new Error(`Upload failed: ${error.message}`);
    }

    // Get public URL
    const { data: urlData } = supabase.storage
        .from(BUCKET_NAME)
        .getPublicUrl(data.path);

    // Save to media table - using raw insert with explicit typing
    const mediaInsert = {
        path: data.path,
        public_url: urlData.publicUrl,
        alt: file.name
    };

    await supabase
        .from('media')
        .insert(mediaInsert as never);

    return {
        path: data.path,
        publicUrl: urlData.publicUrl
    };
}

/**
 * Delete a file from Supabase Storage.
 */
export async function deleteFile(path: string): Promise<void> {
    const supabase = getSupabaseAdmin();

    const { error } = await supabase.storage
        .from(BUCKET_NAME)
        .remove([path]);

    if (error) {
        throw new Error(`Delete failed: ${error.message}`);
    }

    // Remove from media table
    await supabase.from('media').delete().eq('path', path);
}

/**
 * Get public URL for a file path.
 */
export function getPublicUrl(path: string): string {
    const supabase = getSupabaseAdmin();

    const { data } = supabase.storage
        .from(BUCKET_NAME)
        .getPublicUrl(path);

    return data.publicUrl;
}
