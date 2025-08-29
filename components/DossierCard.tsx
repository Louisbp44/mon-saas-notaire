import Link from 'next/link';
import StatusBadge from './StatusBadge';

export default function DossierCard({ dossier }: { dossier: any }) {
  return (
    <Link
      href={`/dossiers/${dossier.id}`}
      className="block border rounded p-4 bg-white hover:shadow"
    >
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold">{dossier.title}</h3>
          <p className="text-sm text-gray-600">{dossier.address}</p>
        </div>
        <StatusBadge statut={dossier.statut} />
      </div>
    </Link>
  );
}
