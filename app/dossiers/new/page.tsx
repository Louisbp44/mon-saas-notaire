"use client";
import { useState } from 'react';

export default function NewDossierPage() {
  const [title, setTitle] = useState('');
  const [address, setAddress] = useState('');
  const [vendeurEmail, setVendeurEmail] = useState('');
  const [acquereurEmail, setAcquereurEmail] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/dossiers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title,
        address,
        vendeurs: [{ first_name: 'Vendeur', last_name: '', email: vendeurEmail }],
        acquereurs: [
          { first_name: 'Acquéreur', last_name: '', email: acquereurEmail }
        ]
      })
    });
    window.location.href = '/dossiers';
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <h1 className="text-2xl font-bold">Nouveau dossier</h1>
      <input
        className="w-full p-2 border rounded"
        placeholder="Titre"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        className="w-full p-2 border rounded"
        placeholder="Adresse"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />
      <input
        className="w-full p-2 border rounded"
        placeholder="Email vendeur"
        value={vendeurEmail}
        onChange={(e) => setVendeurEmail(e.target.value)}
      />
      <input
        className="w-full p-2 border rounded"
        placeholder="Email acquéreur"
        value={acquereurEmail}
        onChange={(e) => setAcquereurEmail(e.target.value)}
      />
      <button
        type="submit"
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        Créer
      </button>
    </form>
  );
}
