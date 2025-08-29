'use client';
import { useState } from 'react';

type Props = { token: string };

export default function UploadDropzone({ token }: Props) {
  const [message, setMessage] = useState('');

  const onChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('token', token);
    fd.append('file', file);
    const res = await fetch('/api/public-upload', { method: 'POST', body: fd });
    const json = await res.json();
    setMessage(json.error ? json.error : 'Upload réussi');
  };

  return (
    <div className="border-2 border-dashed p-10 text-center">
      <input type="file" onChange={onChange} />
      {message && <p className="mt-2 text-sm">{message}</p>}
    </div>
  );
}
