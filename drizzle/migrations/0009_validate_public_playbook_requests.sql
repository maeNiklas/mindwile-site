ALTER POLICY "Anyone can request the playbook" ON public.playbook_leads
WITH CHECK (
  length(first_name) BETWEEN 1 AND 100
  AND length(email) <= 254
  AND email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND (company IS NULL OR length(company) <= 150)
);