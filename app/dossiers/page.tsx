import Link from 'next/link';
import { supabaseServer } from '@/lib/supabaseServer';
import DossierCard from '@/components/DossierCard';

export default async function DossiersPage() {
  const supabase = supabaseServer();
  const { data: dossiers } = await supabase
    .from('dossiers')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Dossiers</h1>
        <Link
          href="/dossiers/new"
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Nouveau dossier
        </Link>
      </div>
      <div className="grid gap-4">
        {dossiers?.map((d) => (
          <DossierCard key={d.id} dossier={d} />
        ))}
      </div>
    </div>
  );
}
