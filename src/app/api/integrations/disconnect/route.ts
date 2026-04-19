import { auth } from '@/lib/auth';
import { deleteIntegration } from '@/lib/db/integrations';
import { NextResponse } from 'next/server';

export async function DELETE(req: Request) {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const { provider } = await req.json() as { provider: string };
    if (!provider) return NextResponse.json({ error: 'Missing provider' }, { status: 400 });
    await deleteIntegration(session.user.id, provider);
    return NextResponse.json({ success: true });
}
