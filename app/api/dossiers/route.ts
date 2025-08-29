import { NextRequest, NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabaseServer';
import { dossierCreateSchema } from '@/lib/validations';
import { appendEvent } from '@/lib/events';

export async function POST(req: NextRequest) {
  const json = await req.json();
  const parsed = dossierCreateSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }
  const { title, address, vendeurs, acquereurs } = parsed.data;
  const supabase = supabaseServer();

  const { data: dossier, error } = await supabase
    .from('dossiers')
    .insert({ title, address, statut: 'NOUVEAU', created_by: null })
    .select()
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const parties = [...vendeurs, ...acquereurs];
  for (const p of parties) {
    const { data: party } = await supabase
      .from('parties')
      .insert(p)
      .select()
      .single();
    const role = vendeurs.includes(p) ? 'vendeur' : 'acquereur';
    await supabase.from('dossier_parties').insert({
      dossier_id: dossier.id,
      party_id: party.id,
      role
    });
  }

  await appendEvent(supabase, dossier.id, 'DOSSIER_CREATED', { title });

  return NextResponse.json({ dossier });
}
