import { getSupabaseAdmin } from "@/lib/supabase";

/** Get user's current token balance */
export async function getUserTokenBalance(userId: string): Promise<number> {
    const { data, error } = await getSupabaseAdmin()
        .from("users")
        .select("token_balance")
        .eq("id", userId)
        .single();

    if (error?.code === "PGRST116") return 5000; // Default for new users
    if (error) throw error;
    return data?.token_balance ?? 5000;
}

/** Atomically deduct tokens from user balance */
export async function deductUserTokens(userId: string, amount: number): Promise<void> {
    const current = await getUserTokenBalance(userId);
    const newBalance = Math.max(0, current - amount);
    const { error } = await getSupabaseAdmin()
        .from("users")
        .update({ token_balance: newBalance, updated_at: new Date().toISOString() })
        .eq("id", userId);
    if (error) throw error;
}

/** Get user subscription tier */
export async function getUserTier(userId: string): Promise<"Free" | "Pro" | "Enterprise"> {
    const { data, error } = await getSupabaseAdmin()
        .from("users")
        .select("subscription_tier")
        .eq("id", userId)
        .single();

    if (error?.code === "PGRST116") return "Free";
    if (error) throw error;
    return (data?.subscription_tier as "Free" | "Pro" | "Enterprise") ?? "Free";
}

/** Upsert user after OAuth sign-in */
export async function upsertUser(email: string, name?: string | null, avatarUrl?: string | null) {
    const { data, error } = await getSupabaseAdmin()
        .from("users")
        .upsert({ email, name: name ?? null, avatar_url: avatarUrl ?? null, updated_at: new Date().toISOString() }, { onConflict: "email" })
        .select()
        .single();
    if (error) throw error;
    return data;
}
