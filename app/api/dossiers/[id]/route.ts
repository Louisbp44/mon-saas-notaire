import { NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabaseServer';

export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const supabase = supabaseServer();
  const { data: dossier } = await supabase
    .from('dossiers')
    .select('*')
    .eq('id', params.id)
    .single();
  if (!dossier) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  const { data: parties } = await supabase
    .from('dossier_parties')
    .select('role, parties(*)')
    .eq('dossier_id', params.id);
  const vendeurs = parties?.filter((p) => p.role === 'vendeur').map((p) => p.parties);
  const acquereurs = parties?.filter((p) => p.role === 'acquereur').map((p) => p.parties);

  const { data: documents } = await supabase
    .from('documents')
    .select('*')
    .eq('dossier_id', params.id);

  const { data: requests } = await supabase
    .from('requests')
    .select('*')
    .eq('dossier_id', params.id);

  const { data: events } = await supabase
    .from('events')
    .select('*')
    .eq('dossier_id', params.id);

  return NextResponse.json({
    dossier,
    parties: { vendeurs, acquereurs },
    documents,
    requests,
    events
  });
}
