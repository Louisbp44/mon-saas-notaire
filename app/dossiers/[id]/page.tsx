import { notFound } from 'next/navigation';
import { supabaseServer } from '@/lib/supabaseServer';
import PiecesList from '@/components/PiecesList';
import Timeline from '@/components/Timeline';

export default async function DossierDetail({ params }: { params: { id: string } }) {
  const supabase = supabaseServer();
  const { data: dossier } = await supabase
    .from('dossiers')
    .select('*')
    .eq('id', params.id)
    .single();

  if (!dossier) return notFound();

  const { data: documents } = await supabase
    .from('documents')
    .select('*')
    .eq('dossier_id', params.id);

  const { data: events } = await supabase
    .from('events')
    .select('*')
    .eq('dossier_id', params.id)
    .order('created_at', { ascending: false });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">{dossier.title}</h1>
        <p className="text-gray-600">{dossier.address}</p>
      </div>
      <div>
        <h2 className="text-xl font-semibold mb-2">Pièces</h2>
        <PiecesList documents={documents || []} dossierId={dossier.id} />
      </div>
      <div>
        <h2 className="text-xl font-semibold mb-2">Journal</h2>
        <Timeline events={events || []} />
      </div>
    </div>
  );
}
