import { SupabaseClient } from '@supabase/supabase-js';

export async function appendEvent(
  supabase: SupabaseClient,
  dossierId: string,
  type: string,
  payload: any = {}
) {
  await supabase.from('events').insert({
    dossier_id: dossierId,
    type,
    payload
  });
}
