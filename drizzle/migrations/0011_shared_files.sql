-- Files uploaded in admin and shared through https://mindwile.com/f/<token>.
-- The bucket is private: the /f route checks the token and redirects to a short-lived signed URL.
INSERT INTO storage.buckets (id, name, public, file_size_limit)
VALUES ('shared-files', 'shared-files', false, 52428800)
ON CONFLICT (id) DO NOTHING;

CREATE TABLE IF NOT EXISTS public.shared_files (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  token text NOT NULL UNIQUE DEFAULT encode(extensions.gen_random_bytes(9), 'hex'),
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 200),
  storage_path text NOT NULL UNIQUE,
  content_type text,
  size_bytes bigint NOT NULL DEFAULT 0,
  download_count integer NOT NULL DEFAULT 0,
  last_downloaded_at timestamptz,
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT shared_files_token_format CHECK (token ~ '^[a-f0-9]{18}$')
);

ALTER TABLE public.shared_files ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admins manage shared files" ON public.shared_files;
CREATE POLICY "Admins manage shared files" ON public.shared_files
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));
