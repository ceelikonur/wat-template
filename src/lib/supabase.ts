import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

let supabaseAdmin: ReturnType<typeof createClient> | null = null;

/** Singleton Supabase admin client (service role — bypasses RLS) */
export function getSupabaseAdmin() {
    if (!supabaseAdmin) {
        if (!supabaseUrl || !supabaseServiceKey) {
            throw new Error("Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment");
        }
        supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
            auth: { persistSession: false },
        });
    }
    return supabaseAdmin;
}
