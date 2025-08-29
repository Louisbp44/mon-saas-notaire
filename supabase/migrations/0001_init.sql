-- ENUMS
do $$ begin
  create type statut as enum ('NOUVEAU','PIECES','ACTE','CLOS');
  create type party_role as enum ('vendeur','acquereur');
  create type doc_kind as enum ('titre','dpe','erp','diag_elecgaz','copro','surface');
  create type request_status as enum ('OUVERTE','FOURNIE','EXPIREE');
exception when duplicate_object then null; end $$;

-- TABLES
create table if not exists dossiers (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  address text not null,
  statut statut not null default 'NOUVEAU',
  created_by uuid,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists parties (
  id uuid primary key default gen_random_uuid(),
  first_name text,
  last_name text,
  email text
);

create table if not exists dossier_parties (
  dossier_id uuid references dossiers(id) on delete cascade,
  party_id uuid references parties(id) on delete cascade,
  role party_role not null,
  primary key (dossier_id, party_id, role)
);

create table if not exists requests (
  id uuid primary key default gen_random_uuid(),
  dossier_id uuid references dossiers(id) on delete cascade,
  requested_by uuid,
  target_email text,
  kind doc_kind,
  message text,
  due_date date,
  status request_status not null default 'OUVERTE',
  created_at timestamptz default now()
);

create table if not exists documents (
  id uuid primary key default gen_random_uuid(),
  dossier_id uuid references dossiers(id) on delete cascade,
  request_id uuid references requests(id),
  owner_user_id uuid,
  kind doc_kind,
  name text,
  storage_path text,
  mime_type text,
  size_bytes bigint,
  validated_at timestamptz,
  created_at timestamptz default now()
);

create table if not exists public_links (
  id uuid primary key default gen_random_uuid(),
  dossier_id uuid references dossiers(id) on delete cascade,
  request_id uuid references requests(id),
  kind doc_kind,
  token text unique,
  expires_at timestamptz,
  used_at timestamptz
);

create table if not exists events (
  id uuid primary key default gen_random_uuid(),
  dossier_id uuid references dossiers(id) on delete cascade,
  type text,
  payload jsonb,
  actor_user_id uuid,
  created_at timestamptz default now()
);

-- INDEXES
create index if not exists idx_documents_dossier on documents(dossier_id);
create index if not exists idx_requests_dossier on requests(dossier_id);
create index if not exists idx_events_dossier on events(dossier_id);
create index if not exists idx_public_links_token on public_links(token);

-- RLS
alter table dossiers enable row level security;
create policy dossier_policy on dossiers for all using (created_by = auth.uid());

alter table documents enable row level security;
create policy documents_policy on documents for all using (
  dossier_id in (select id from dossiers where created_by = auth.uid())
);

alter table requests enable row level security;
create policy requests_policy on requests for all using (
  dossier_id in (select id from dossiers where created_by = auth.uid())
);

alter table events enable row level security;
create policy events_policy on events for all using (
  dossier_id in (select id from dossiers where created_by = auth.uid())
);

alter table public_links enable row level security;
create policy public_links_no_access on public_links for all using (false);
