'use client';
import { useState } from 'react';
import RequestModal from './RequestModal';

const TYPES = ['titre', 'dpe', 'erp', 'diag_elecgaz', 'copro', 'surface'] as const;

type Props = {
  documents: any[];
  dossierId: string;
};

export default function PiecesList({ documents, dossierId }: Props) {
  const [requestKind, setRequestKind] = useState<string | null>(null);
  return (
    <div>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left">
            <th className="p-2">Type</th>
            <th className="p-2">État</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {TYPES.map((t) => {
            const doc = documents.find((d) => d.kind === t);
            const state = doc?.validated_at
              ? 'validée'
              : doc
              ? 'fournie'
              : 'manquante';
            return (
              <tr key={t} className="border-t">
                <td className="p-2">{t}</td>
                <td className="p-2 capitalize">{state}</td>
                <td className="p-2 space-x-2">
                  <button
                    onClick={() => setRequestKind(t)}
                    className="px-2 py-1 text-xs bg-gray-200 rounded"
                  >
                    Demander
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {requestKind && (
        <RequestModal
          kind={requestKind}
          dossierId={dossierId}
          onClose={() => setRequestKind(null)}
        />
      )}
    </div>
  );
}
