-- Allow League Admins to manage only news issued by leagues assigned to them.
-- Existing AHBA-wide admin policy remains unchanged.
DROP POLICY IF EXISTS "League admins read assigned league news" ON public.news_articles;
CREATE POLICY "League admins read assigned league news"
ON public.news_articles
FOR SELECT
TO authenticated
USING (
  issuer ->> 'id' IS NOT NULL
  AND issuer ->> 'id' <> 'ahba'
  AND public.can_manage_league(issuer ->> 'id')
);

DROP POLICY IF EXISTS "League admins insert assigned league news" ON public.news_articles;
CREATE POLICY "League admins insert assigned league news"
ON public.news_articles
FOR INSERT
TO authenticated
WITH CHECK (
  issuer ->> 'id' IS NOT NULL
  AND issuer ->> 'id' <> 'ahba'
  AND public.can_manage_league(issuer ->> 'id')
);

DROP POLICY IF EXISTS "League admins update assigned league news" ON public.news_articles;
CREATE POLICY "League admins update assigned league news"
ON public.news_articles
FOR UPDATE
TO authenticated
USING (
  issuer ->> 'id' IS NOT NULL
  AND issuer ->> 'id' <> 'ahba'
  AND public.can_manage_league(issuer ->> 'id')
)
WITH CHECK (
  issuer ->> 'id' IS NOT NULL
  AND issuer ->> 'id' <> 'ahba'
  AND public.can_manage_league(issuer ->> 'id')
);

DROP POLICY IF EXISTS "League admins delete assigned league news" ON public.news_articles;
CREATE POLICY "League admins delete assigned league news"
ON public.news_articles
FOR DELETE
TO authenticated
USING (
  issuer ->> 'id' IS NOT NULL
  AND issuer ->> 'id' <> 'ahba'
  AND public.can_manage_league(issuer ->> 'id')
);
