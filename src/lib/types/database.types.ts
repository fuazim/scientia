// Database types - Auto-generated from Supabase schema
// Run `npx supabase gen types typescript` to regenerate

export interface Database {
    public: {
        Tables: {
            profiles: {
                Row: {
                    id: string;
                    email: string;
                    full_name: string | null;
                    role: 'admin' | 'staff';
                    created_at: string;
                };
                Insert: {
                    id: string;
                    email: string;
                    full_name?: string | null;
                    role?: 'admin' | 'staff';
                    created_at?: string;
                };
                Update: {
                    id?: string;
                    email?: string;
                    full_name?: string | null;
                    role?: 'admin' | 'staff';
                    created_at?: string;
                };
            };
            room_types: {
                Row: {
                    id: string;
                    slug: string;
                    name: string;
                    description: string | null;
                    base_price: number;
                    currency: string;
                    capacity: number;
                    bed_type: string | null;
                    size_m2: number | null;
                    amenities: string[] | null;
                    cover_image: string | null;
                    gallery: string[] | null;
                    is_active: boolean;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id?: string;
                    slug: string;
                    name: string;
                    description?: string | null;
                    base_price: number;
                    currency?: string;
                    capacity: number;
                    bed_type?: string | null;
                    size_m2?: number | null;
                    amenities?: string[] | null;
                    cover_image?: string | null;
                    gallery?: string[] | null;
                    is_active?: boolean;
                    created_at?: string;
                    updated_at?: string;
                };
                Update: {
                    id?: string;
                    slug?: string;
                    name?: string;
                    description?: string | null;
                    base_price?: number;
                    currency?: string;
                    capacity?: number;
                    bed_type?: string | null;
                    size_m2?: number | null;
                    amenities?: string[] | null;
                    cover_image?: string | null;
                    gallery?: string[] | null;
                    is_active?: boolean;
                    created_at?: string;
                    updated_at?: string;
                };
            };
            room_inventory: {
                Row: {
                    id: string;
                    room_type_id: string;
                    date: string;
                    available_units: number;
                };
                Insert: {
                    id?: string;
                    room_type_id: string;
                    date: string;
                    available_units: number;
                };
                Update: {
                    id?: string;
                    room_type_id?: string;
                    date?: string;
                    available_units?: number;
                };
            };
            seasonal_rules: {
                Row: {
                    id: string;
                    name: string;
                    start_date: string;
                    end_date: string;
                    multiplier: number;
                };
                Insert: {
                    id?: string;
                    name: string;
                    start_date: string;
                    end_date: string;
                    multiplier: number;
                };
                Update: {
                    id?: string;
                    name?: string;
                    start_date?: string;
                    end_date?: string;
                    multiplier?: number;
                };
            };
            rate_settings: {
                Row: {
                    id: string;
                    weekend_modifier: number;
                };
                Insert: {
                    id?: string;
                    weekend_modifier: number;
                };
                Update: {
                    id?: string;
                    weekend_modifier?: number;
                };
            };
            bookings: {
                Row: {
                    id: string;
                    booking_code: string;
                    room_type_id: string;
                    check_in: string;
                    check_out: string;
                    guests_count: number;
                    full_name: string;
                    email: string;
                    phone: string | null;
                    total_price: number;
                    currency: string;
                    status: 'pending' | 'confirmed' | 'cancelled';
                    notes: string | null;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    booking_code: string;
                    room_type_id: string;
                    check_in: string;
                    check_out: string;
                    guests_count: number;
                    full_name: string;
                    email: string;
                    phone?: string | null;
                    total_price: number;
                    currency?: string;
                    status?: 'pending' | 'confirmed' | 'cancelled';
                    notes?: string | null;
                    created_at?: string;
                };
                Update: {
                    id?: string;
                    booking_code?: string;
                    room_type_id?: string;
                    check_in?: string;
                    check_out?: string;
                    guests_count?: number;
                    full_name?: string;
                    email?: string;
                    phone?: string | null;
                    total_price?: number;
                    currency?: string;
                    status?: 'pending' | 'confirmed' | 'cancelled';
                    notes?: string | null;
                    created_at?: string;
                };
            };
            booking_guests: {
                Row: {
                    id: string;
                    booking_id: string;
                    guest_name: string;
                    guest_id_number: string | null;
                };
                Insert: {
                    id?: string;
                    booking_id: string;
                    guest_name: string;
                    guest_id_number?: string | null;
                };
                Update: {
                    id?: string;
                    booking_id?: string;
                    guest_name?: string;
                    guest_id_number?: string | null;
                };
            };
            blog_posts: {
                Row: {
                    id: string;
                    slug: string;
                    title: string;
                    excerpt: string | null;
                    content: string;
                    content_format: 'markdown' | 'html';
                    cover_image: string | null;
                    status: 'draft' | 'published';
                    published_at: string | null;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id?: string;
                    slug: string;
                    title: string;
                    excerpt?: string | null;
                    content: string;
                    content_format?: 'markdown' | 'html';
                    cover_image?: string | null;
                    status?: 'draft' | 'published';
                    published_at?: string | null;
                    created_at?: string;
                    updated_at?: string;
                };
                Update: {
                    id?: string;
                    slug?: string;
                    title?: string;
                    excerpt?: string | null;
                    content?: string;
                    content_format?: 'markdown' | 'html';
                    cover_image?: string | null;
                    status?: 'draft' | 'published';
                    published_at?: string | null;
                    created_at?: string;
                    updated_at?: string;
                };
            };
            blog_tags: {
                Row: {
                    id: string;
                    name: string;
                    slug: string;
                };
                Insert: {
                    id?: string;
                    name: string;
                    slug: string;
                };
                Update: {
                    id?: string;
                    name?: string;
                    slug?: string;
                };
            };
            post_tags: {
                Row: {
                    post_id: string;
                    tag_id: string;
                };
                Insert: {
                    post_id: string;
                    tag_id: string;
                };
                Update: {
                    post_id?: string;
                    tag_id?: string;
                };
            };
            media: {
                Row: {
                    id: string;
                    path: string;
                    public_url: string;
                    alt: string | null;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    path: string;
                    public_url: string;
                    alt?: string | null;
                    created_at?: string;
                };
                Update: {
                    id?: string;
                    path?: string;
                    public_url?: string;
                    alt?: string | null;
                    created_at?: string;
                };
            };
            settings: {
                Row: {
                    id: string;
                    hotel_name: string;
                    address: string | null;
                    phone: string | null;
                    email: string | null;
                    map_embed_url: string | null;
                    social: Record<string, string> | null;
                };
                Insert: {
                    id?: string;
                    hotel_name: string;
                    address?: string | null;
                    phone?: string | null;
                    email?: string | null;
                    map_embed_url?: string | null;
                    social?: Record<string, string> | null;
                };
                Update: {
                    id?: string;
                    hotel_name?: string;
                    address?: string | null;
                    phone?: string | null;
                    email?: string | null;
                    map_embed_url?: string | null;
                    social?: Record<string, string> | null;
                };
            };
        };
        Views: Record<string, never>;
        Functions: Record<string, never>;
        Enums: Record<string, never>;
    };
}
