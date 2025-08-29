'use client';
import { useState } from 'react';

interface Props {
  dossierId: string;
  kind: string;
  onClose: () => void;
}

export default function RequestModal({ dossierId, kind, onClose }: Props) {
  const [email, setEmail] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/requests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dossierId, targetEmail: email, kind })
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50">
      <form onSubmit={submit} className="bg-white p-6 rounded space-y-4">
        <h3 className="font-bold">Demander la pièce {kind}</h3>
        <input
          className="w-full p-2 border rounded"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <div className="flex justify-end space-x-2">
          <button type="button" onClick={onClose} className="px-3 py-1">
            Annuler
          </button>
          <button type="submit" className="px-3 py-1 bg-blue-600 text-white rounded">
            Envoyer
          </button>
        </div>
      </form>
    </div>
  );
}
