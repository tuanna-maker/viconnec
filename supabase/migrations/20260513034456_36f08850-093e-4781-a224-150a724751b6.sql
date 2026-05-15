ALTER TABLE public.demo_bookings ADD COLUMN location_interest TEXT;

DROP POLICY IF EXISTS "Anyone can submit a demo booking" ON public.demo_bookings;

CREATE POLICY "Anyone can submit a demo booking"
ON public.demo_bookings FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(full_name) BETWEEN 1 AND 120
  AND length(company) BETWEEN 1 AND 200
  AND length(email) BETWEEN 3 AND 255
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND (phone IS NULL OR length(phone) <= 40)
  AND (industry IS NULL OR length(industry) <= 120)
  AND (message IS NULL OR length(message) <= 2000)
  AND (location_interest IS NULL OR length(location_interest) <= 200)
);