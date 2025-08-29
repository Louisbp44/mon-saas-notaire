import { NextRequest, NextResponse } from 'next/server';
import { randomBytes } from 'crypto';
import { supabaseServer } from '@/lib/supabaseServer';
import { requestSchema } from '@/lib/validations';
import { sendRequestEmail } from '@/lib/mail';
import { appendEvent } from '@/lib/events';

export async function POST(req: NextRequest) {
  const json = await req.json();
  const parsed = requestSchema.safeParse(json);
  if (!parsed.success)
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  const { dossierId, targetEmail, kind, message, dueDate } = parsed.data;
  const supabase = supabaseServer();
  const token = randomBytes(24).toString('base64url');
  const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();

  const { data: request, error } = await supabase
    .from('requests')
    .insert({
      dossier_id: dossierId,
      requested_by: null,
      target_email: targetEmail,
      kind,
      message,
      due_date: dueDate,
      status: 'OUVERTE'
    })
    .select()
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await supabase.from('public_links').insert({
    dossier_id: dossierId,
    request_id: request.id,
    kind,
    token,
    expires_at: expires
  });

  const publicUrl = `${process.env.NEXT_PUBLIC_SITE_URL}/upload/${token}`;
  await sendRequestEmail(targetEmail, publicUrl, kind, dueDate);
  await appendEvent(supabase, dossierId, 'REQUEST_CREATED', { requestId: request.id });

  return NextResponse.json({ requestId: request.id });
}
