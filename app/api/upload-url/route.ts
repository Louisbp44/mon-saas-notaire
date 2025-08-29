import { NextRequest, NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabaseServer';
import { uploadUrlSchema } from '@/lib/validations';

export async function POST(req: NextRequest) {
  const json = await req.json();
  const parsed = uploadUrlSchema.safeParse(json);
  if (!parsed.success)
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const { dossierId, kind, filename } = parsed.data;
  const supabase = supabaseServer();
  const path = `${dossierId}/${Date.now()}-${filename}`;
  const { data, error } = await supabase.storage
    .from('docs')
    .createSignedUploadUrl(path);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  await supabase.from('documents').insert({
    dossier_id: dossierId,
    kind,
    name: filename,
    storage_path: path,
    mime_type: '',
    size_bytes: 0
  });
  return NextResponse.json({ url: data.signedUrl, path });
}
