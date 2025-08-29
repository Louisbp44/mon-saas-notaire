import { NextRequest, NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabaseServer';
import { appendEvent } from '@/lib/events';

export function isLinkValid(link: any) {
  return (
    !!link &&
    !link.used_at &&
    link.expires_at &&
    new Date(link.expires_at) > new Date()
  );
}

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const token = form.get('token') as string;
  const file = form.get('file') as File;
  if (!token || !file)
    return NextResponse.json({ error: 'token et fichier requis' }, { status: 400 });

  const supabase = supabaseServer();
  const { data: link } = await supabase
    .from('public_links')
    .select('*')
    .eq('token', token)
    .single();
  if (!isLinkValid(link))
    return NextResponse.json({ error: 'Lien invalide' }, { status: 400 });

  const path = `${link.dossier_id}/${Date.now()}-${file.name}`;
  const arrayBuffer = await file.arrayBuffer();
  await supabase.storage.from('docs').upload(path, Buffer.from(arrayBuffer));

  await supabase.from('documents').insert({
    dossier_id: link.dossier_id,
    request_id: link.request_id,
    kind: link.kind,
    name: file.name,
    storage_path: path,
    mime_type: file.type,
    size_bytes: file.size
  });
  await supabase
    .from('requests')
    .update({ status: 'FOURNIE' })
    .eq('id', link.request_id);
  await supabase
    .from('public_links')
    .update({ used_at: new Date().toISOString() })
    .eq('id', link.id);
  await appendEvent(supabase, link.dossier_id, 'DOCUMENT_UPLOADED', {
    requestId: link.request_id
  });

  return NextResponse.json({ ok: true });
}
