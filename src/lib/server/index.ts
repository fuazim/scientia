// Scientia Hotel - Server Utilities
// All server-side helpers and Supabase integration

export { getSupabaseClient, getSupabaseAdmin } from './supabase.server.js';
export { createClientSupabase } from './supabase.client.js';
export { requireAdmin, isAdmin, getSession } from './auth.server.js';
export { calculatePrice, getPriceBreakdown } from './pricing.js';
export { checkAvailability, getRoomAvailability } from './availability.js';
export { exportToCSV } from './csv.js';
export { generateSEOMeta, generateJsonLd } from './seo.js';
export { parseMarkdown } from './markdown.js';
export { uploadFile, deleteFile, getPublicUrl } from './upload.js';
