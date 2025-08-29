const colors: Record<string, string> = {
  NOUVEAU: 'bg-gray-200 text-gray-800',
  PIECES: 'bg-yellow-200 text-yellow-800',
  ACTE: 'bg-blue-200 text-blue-800',
  CLOS: 'bg-green-200 text-green-800'
};

export default function StatusBadge({ statut }: { statut: string }) {
  return (
    <span className={`px-2 py-1 text-xs rounded ${colors[statut] || ''}`}>
      {statut}
    </span>
  );
}
