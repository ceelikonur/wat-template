import { auth } from '@/lib/auth';
import { listUserIntegrations } from '@/lib/db/integrations';
import { NextResponse } from 'next/server';

export async function GET() {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const integrations = await listUserIntegrations(session.user.id);
    return NextResponse.json(integrations);
}
