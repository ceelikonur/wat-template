import { auth } from '@/lib/auth';
import { NextResponse } from 'next/server';

type ProviderConfig = {
    authUrl: string;
    clientIdEnv: string;
    scopes: string[];
    extraParams?: Record<string, string>;
};

const PROVIDERS: Record<string, ProviderConfig> = {
    slack: { authUrl: "https://slack.com/oauth/v2/authorize", clientIdEnv: "SLACK_CLIENT_ID", scopes: ["channels:read","chat:write","users:read","users:read.email","im:write"] },
    github: { authUrl: "https://github.com/login/oauth/authorize", clientIdEnv: "GITHUB_CLIENT_ID", scopes: ["repo","user:email"] },
    hubspot: { authUrl: "https://app.hubspot.com/oauth/authorize", clientIdEnv: "HUBSPOT_CLIENT_ID", scopes: ["crm.objects.contacts.read","crm.objects.contacts.write","crm.objects.deals.read","crm.objects.deals.write"] },
    notion: { authUrl: "https://api.notion.com/v1/oauth/authorize", clientIdEnv: "NOTION_CLIENT_ID", scopes: [], extraParams: { response_type: "code", owner: "user" } },
    linear: { authUrl: "https://linear.app/oauth/authorize", clientIdEnv: "LINEAR_CLIENT_ID", scopes: ["read","write","issues:create"] },
    gmail: { authUrl: "https://accounts.google.com/o/oauth2/v2/auth", clientIdEnv: "GOOGLE_CLIENT_ID", scopes: ["https://www.googleapis.com/auth/gmail.send","https://www.googleapis.com/auth/gmail.readonly"], extraParams: { access_type: "offline", prompt: "consent" } },
    google_calendar: { authUrl: "https://accounts.google.com/o/oauth2/v2/auth", clientIdEnv: "GOOGLE_CLIENT_ID", scopes: ["https://www.googleapis.com/auth/calendar"], extraParams: { access_type: "offline", prompt: "consent" } },
    salesforce: { authUrl: "https://login.salesforce.com/services/oauth2/authorize", clientIdEnv: "SALESFORCE_CLIENT_ID", scopes: ["api","refresh_token"] },
    google_analytics: { authUrl: "https://accounts.google.com/o/oauth2/v2/auth", clientIdEnv: "GOOGLE_CLIENT_ID", scopes: ["https://www.googleapis.com/auth/analytics.readonly"], extraParams: { access_type: "offline", prompt: "consent" } },
};

export async function GET(req: Request, { params }: { params: Promise<{ provider: string }> }) {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { provider } = await params;
    const config = PROVIDERS[provider];
    if (!config) return NextResponse.json({ error: `Unknown provider: ${provider}` }, { status: 400 });

    const clientId = process.env[config.clientIdEnv];
    if (!clientId) return NextResponse.json({ error: `${config.clientIdEnv} not configured` }, { status: 500 });

    const state = Buffer.from(JSON.stringify({ userId: session.user.id, provider, ts: Date.now() })).toString('base64url');
    const redirectUri = `${process.env.NEXTAUTH_URL}/api/integrations/callback/${provider}`;

    const url = new URL(config.authUrl);
    url.searchParams.set('client_id', clientId);
    url.searchParams.set('redirect_uri', redirectUri);
    if (config.scopes.length > 0) url.searchParams.set('scope', config.scopes.join(' '));
    url.searchParams.set('state', state);
    if (config.extraParams) {
        for (const [k, v] of Object.entries(config.extraParams)) url.searchParams.set(k, v);
    }

    return NextResponse.redirect(url.toString());
}
