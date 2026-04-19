import { upsertIntegration } from '@/lib/db/integrations';
import { NextResponse } from 'next/server';

type ExchangeConfig = {
    tokenUrl: string;
    clientIdEnv: string;
    clientSecretEnv: string;
    bodyFormat: 'form' | 'json';
    authStyle?: 'basic';
};

const EXCHANGE_CONFIGS: Record<string, ExchangeConfig> = {
    slack: { tokenUrl: "https://slack.com/api/oauth.v2.access", clientIdEnv: "SLACK_CLIENT_ID", clientSecretEnv: "SLACK_CLIENT_SECRET", bodyFormat: "form" },
    github: { tokenUrl: "https://github.com/login/oauth/access_token", clientIdEnv: "GITHUB_CLIENT_ID", clientSecretEnv: "GITHUB_CLIENT_SECRET", bodyFormat: "json" },
    hubspot: { tokenUrl: "https://api.hubapi.com/oauth/v1/token", clientIdEnv: "HUBSPOT_CLIENT_ID", clientSecretEnv: "HUBSPOT_CLIENT_SECRET", bodyFormat: "form" },
    notion: { tokenUrl: "https://api.notion.com/v1/oauth/token", clientIdEnv: "NOTION_CLIENT_ID", clientSecretEnv: "NOTION_CLIENT_SECRET", bodyFormat: "json", authStyle: "basic" },
    linear: { tokenUrl: "https://api.linear.app/oauth/token", clientIdEnv: "LINEAR_CLIENT_ID", clientSecretEnv: "LINEAR_CLIENT_SECRET", bodyFormat: "form" },
    gmail: { tokenUrl: "https://oauth2.googleapis.com/token", clientIdEnv: "GOOGLE_CLIENT_ID", clientSecretEnv: "GOOGLE_CLIENT_SECRET", bodyFormat: "form" },
    google_calendar: { tokenUrl: "https://oauth2.googleapis.com/token", clientIdEnv: "GOOGLE_CLIENT_ID", clientSecretEnv: "GOOGLE_CLIENT_SECRET", bodyFormat: "form" },
    google_analytics: { tokenUrl: "https://oauth2.googleapis.com/token", clientIdEnv: "GOOGLE_CLIENT_ID", clientSecretEnv: "GOOGLE_CLIENT_SECRET", bodyFormat: "form" },
    salesforce: { tokenUrl: "https://login.salesforce.com/services/oauth2/token", clientIdEnv: "SALESFORCE_CLIENT_ID", clientSecretEnv: "SALESFORCE_CLIENT_SECRET", bodyFormat: "form" },
};

export async function GET(req: Request, { params }: { params: Promise<{ provider: string }> }) {
    const { provider } = await params;
    const url = new URL(req.url);
    const code = url.searchParams.get('code');
    const stateParam = url.searchParams.get('state');

    if (!code || !stateParam) {
        return NextResponse.redirect(new URL('/dashboard/integrations?error=missing_params', process.env.NEXTAUTH_URL!));
    }

    let userId: string;
    try {
        const decoded = JSON.parse(Buffer.from(stateParam, 'base64url').toString());
        userId = decoded.userId;
    } catch {
        return NextResponse.redirect(new URL('/dashboard/integrations?error=invalid_state', process.env.NEXTAUTH_URL!));
    }

    const config = EXCHANGE_CONFIGS[provider];
    if (!config) {
        return NextResponse.redirect(new URL('/dashboard/integrations?error=unknown_provider', process.env.NEXTAUTH_URL!));
    }

    const clientId = process.env[config.clientIdEnv]!;
    const clientSecret = process.env[config.clientSecretEnv]!;
    const redirectUri = `${process.env.NEXTAUTH_URL}/api/integrations/callback/${provider}`;

    try {
        const headers: Record<string, string> = { 'Accept': 'application/json' };
        let body: string;

        if (config.bodyFormat === 'form') {
            headers['Content-Type'] = 'application/x-www-form-urlencoded';
            const formData = new URLSearchParams({ grant_type: 'authorization_code', code, redirect_uri: redirectUri, client_id: clientId, client_secret: clientSecret });
            body = formData.toString();
        } else {
            headers['Content-Type'] = 'application/json';
            if (config.authStyle === 'basic') {
                headers['Authorization'] = `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString('base64')}`;
            }
            body = JSON.stringify({ grant_type: 'authorization_code', code, redirect_uri: redirectUri });
        }

        const res = await fetch(config.tokenUrl, { method: 'POST', headers, body });
        const data = await res.json() as Record<string, unknown>;

        const accessToken = data.access_token as string;
        if (!accessToken) throw new Error(`No access_token in response: ${JSON.stringify(data)}`);

        const refreshToken = (data.refresh_token as string) ?? null;
        const expiresIn = data.expires_in as number | undefined;
        const expiresAt = expiresIn ? new Date(Date.now() + expiresIn * 1000) : null;
        const scope = data.scope as string | undefined;
        const scopes = scope ? scope.split(/[\s,]+/) : null;

        await upsertIntegration(userId, provider, accessToken, refreshToken, scopes, expiresAt, null);

        return NextResponse.redirect(new URL('/dashboard/integrations?connected=' + provider, process.env.NEXTAUTH_URL!));
    } catch (err) {
        console.error(`[OAuth callback] ${provider} error:`, err);
        return NextResponse.redirect(new URL('/dashboard/integrations?error=token_exchange_failed', process.env.NEXTAUTH_URL!));
    }
}
