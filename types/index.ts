export type Dossier = {
  id: string;
  title: string;
  address: string;
  statut: string;
};

export type Document = {
  id: string;
  dossier_id: string;
  kind: string;
  name: string;
  storage_path: string;
  validated_at?: string;
};

export type Event = {
  id: string;
  dossier_id: string;
  type: string;
  created_at: string;
  payload: any;
};
