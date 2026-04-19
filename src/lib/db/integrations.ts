import { getSupabaseAdmin } from "@/lib/supabase";
import { encryptToken, decryptToken } from "@/lib/encryption";

export interface IntegrationRecord {
    id: string;
    user_id: string;
    provider: string;
    scopes: string[] | null;
    expires_at: string | null;
    metadata: Record<string, unknown> | null;
    created_at: string;
    updated_at: string;
}

/** List all integrations for a user (no tokens returned) */
export async function listUserIntegrations(userId: string): Promise<IntegrationRecord[]> {
    const { data, error } = await getSupabaseAdmin()
        .from("user_integrations")
        .select("id, user_id, provider, scopes, expires_at, metadata, created_at, updated_at")
        .eq("user_id", userId)
        .order("provider");

    if (error) throw error;
    return data ?? [];
}

/** Upsert an integration (stores tokens AES-256-GCM encrypted) */
export async function upsertIntegration(
    userId: string,
    provider: string,
    accessToken: string,
    refreshToken: string | null,
    scopes: string[] | null,
    expiresAt: Date | null,
    metadata: Record<string, unknown> | null,
): Promise<void> {
    const encrypted_access_token = encryptToken(accessToken);
    const encrypted_refresh_token = refreshToken ? encryptToken(refreshToken) : null;

    const { error } = await getSupabaseAdmin()
        .from("user_integrations")
        .upsert(
            {
                user_id: userId,
                provider,
                encrypted_access_token,
                encrypted_refresh_token,
                scopes,
                expires_at: expiresAt?.toISOString() ?? null,
                metadata,
                updated_at: new Date().toISOString(),
            },
            { onConflict: "user_id,provider" },
        );

    if (error) throw error;
}

/** Delete an integration for a user+provider */
export async function deleteIntegration(userId: string, provider: string): Promise<void> {
    const { error } = await getSupabaseAdmin()
        .from("user_integrations")
        .delete()
        .eq("user_id", userId)
        .eq("provider", provider);

    if (error) throw error;
}

/** Get the decrypted access token for a provider. Throws if not connected. */
export async function getDecryptedToken(userId: string, provider: string): Promise<string> {
    const { data, error } = await getSupabaseAdmin()
        .from("user_integrations")
        .select("encrypted_access_token")
        .eq("user_id", userId)
        .eq("provider", provider)
        .single();

    if (error?.code === "PGRST116") throw new Error(`No ${provider} integration found for user`);
    if (error) throw error;
    if (!data?.encrypted_access_token) throw new Error(`No token stored for ${provider}`);

    return decryptToken(data.encrypted_access_token);
}
