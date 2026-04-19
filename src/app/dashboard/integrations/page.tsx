'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';

interface Integration {
    provider: string;
    created_at: string;
}

interface ProviderDef {
    id: string;
    label: string;
    description: string;
    apiKeyOnly?: boolean;
    comingSoon?: boolean;
}

const PROVIDER_GROUPS: { category: string; providers: ProviderDef[] }[] = [
    {
        category: 'Communication',
        providers: [
            { id: 'slack', label: 'Slack', description: 'Post messages and send DMs' },
        ],
    },
    {
        category: 'Developer Tools',
        providers: [
            { id: 'github', label: 'GitHub', description: 'Create issues and pull requests' },
            { id: 'linear', label: 'Linear', description: 'Create and manage issues' },
            { id: 'notion', label: 'Notion', description: 'Create pages and query databases' },
        ],
    },
    {
        category: 'Email',
        providers: [
            { id: 'gmail', label: 'Gmail', description: 'Send and read emails' },
            { id: 'sendgrid', label: 'SendGrid', description: 'Transactional email via API key', apiKeyOnly: true },
        ],
    },
    {
        category: 'CRM',
        providers: [
            { id: 'hubspot', label: 'HubSpot', description: 'Manage contacts, deals, and pipeline' },
            { id: 'salesforce', label: 'Salesforce', description: 'CRM records and SOQL queries' },
        ],
    },
    {
        category: 'Calendar',
        providers: [
            { id: 'google_calendar', label: 'Google Calendar', description: 'Create events and check availability' },
        ],
    },
    {
        category: 'Analytics',
        providers: [
            { id: 'google_analytics', label: 'Google Analytics', description: 'Query site analytics data' },
            { id: 'amplitude', label: 'Amplitude', description: 'Event analytics via API key', apiKeyOnly: true },
        ],
    },
];

export default function IntegrationsPage() {
    const [connected, setConnected] = useState<Set<string>>(new Set());
    const [loading, setLoading] = useState(true);
    const [disconnecting, setDisconnecting] = useState<string | null>(null);
    const searchParams = useSearchParams();

    const connectedParam = searchParams.get('connected');
    const errorParam = searchParams.get('error');

    useEffect(() => {
        fetch('/api/integrations/list')
            .then(r => r.json())
            .then((data: Integration[]) => {
                setConnected(new Set(data.map(i => i.provider)));
            })
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    async function handleDisconnect(provider: string) {
        setDisconnecting(provider);
        try {
            await fetch('/api/integrations/disconnect', {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ provider }),
            });
            setConnected(prev => { const n = new Set(prev); n.delete(provider); return n; });
        } catch (err) {
            console.error(err);
        } finally {
            setDisconnecting(null);
        }
    }

    function handleConnect(provider: string) {
        window.location.href = `/api/integrations/connect/${provider}`;
    }

    return (
        <div className="max-w-4xl mx-auto p-6">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Integrations</h1>
                <p className="mt-1 text-sm text-gray-500">
                    Connect your accounts to enable AI-powered actions across your tools.
                </p>
            </div>

            {connectedParam && (
                <div className="mb-6 rounded-lg bg-green-50 border border-green-200 p-4 text-sm text-green-800">
                    Successfully connected <strong>{connectedParam}</strong>.
                </div>
            )}
            {errorParam && (
                <div className="mb-6 rounded-lg bg-red-50 border border-red-200 p-4 text-sm text-red-800">
                    Connection failed: <strong>{errorParam.replace(/_/g, ' ')}</strong>. Please try again.
                </div>
            )}

            {loading ? (
                <div className="text-sm text-gray-400">Loading...</div>
            ) : (
                <div className="space-y-8">
                    {PROVIDER_GROUPS.map(group => (
                        <div key={group.category}>
                            <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
                                {group.category}
                            </h2>
                            <div className="grid gap-3 sm:grid-cols-2">
                                {group.providers.map(provider => {
                                    const isConnected = connected.has(provider.id);
                                    return (
                                        <div
                                            key={provider.id}
                                            className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
                                        >
                                            <div className="min-w-0">
                                                <div className="flex items-center gap-2">
                                                    <span className="font-medium text-gray-900">{provider.label}</span>
                                                    {isConnected && (
                                                        <span className="inline-flex items-center rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">
                                                            Connected
                                                        </span>
                                                    )}
                                                    {provider.apiKeyOnly && (
                                                        <span className="inline-flex items-center rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
                                                            API Key
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="mt-0.5 text-xs text-gray-500">{provider.description}</p>
                                                {provider.apiKeyOnly && (
                                                    <p className="mt-1 text-xs text-gray-400">Configure in <code className="bg-gray-100 px-1 rounded">.env.local</code></p>
                                                )}
                                            </div>
                                            {!provider.apiKeyOnly && (
                                                <div className="ml-4 shrink-0">
                                                    {isConnected ? (
                                                        <button
                                                            onClick={() => handleDisconnect(provider.id)}
                                                            disabled={disconnecting === provider.id}
                                                            className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-50"
                                                        >
                                                            {disconnecting === provider.id ? 'Disconnecting...' : 'Disconnect'}
                                                        </button>
                                                    ) : (
                                                        <button
                                                            onClick={() => handleConnect(provider.id)}
                                                            className="rounded-lg bg-black px-3 py-1.5 text-xs font-medium text-white hover:bg-gray-800"
                                                        >
                                                            Connect
                                                        </button>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
