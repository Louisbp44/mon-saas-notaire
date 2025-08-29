import UploadDropzone from '@/components/UploadDropzone';

export default function PublicUpload({ params }: { params: { token: string } }) {
  return (
    <div className="max-w-xl mx-auto py-10">
      <h1 className="text-2xl font-bold mb-4">Déposer un document</h1>
      <UploadDropzone token={params.token} />
    </div>
  );
}
