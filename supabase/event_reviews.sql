-- Community Event Reviews & Ratings schema for utsav (Belagavi)
CREATE TABLE IF NOT EXISTS public.event_reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id text NOT NULL,
  reviewer_name text NOT NULL CHECK (char_length(trim(reviewer_name)) BETWEEN 2 AND 60),
  rating int2 NOT NULL CHECK (rating >= 1 AND rating <= 5),
  crowd_experience text CHECK (
    crowd_experience IS NULL OR
    crowd_experience IN ('Manageable', 'Packed', 'Well-Organized', 'Family-Friendly')
  ),
  comment text NOT NULL CHECK (char_length(trim(comment)) BETWEEN 4 AND 400),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_event_reviews_event_created
  ON public.event_reviews (event_id, created_at DESC);

ALTER TABLE public.event_reviews ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON TABLE public.event_reviews TO anon, authenticated;

DROP POLICY IF EXISTS "Public read event reviews" ON public.event_reviews;
CREATE POLICY "Public read event reviews"
  ON public.event_reviews
  FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Public insert event reviews" ON public.event_reviews;
CREATE POLICY "Public insert event reviews"
  ON public.event_reviews
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    char_length(trim(reviewer_name)) BETWEEN 2 AND 60
    AND rating >= 1 AND rating <= 5
    AND char_length(trim(comment)) BETWEEN 4 AND 400
    AND (
      crowd_experience IS NULL OR
      crowd_experience IN ('Manageable', 'Packed', 'Well-Organized', 'Family-Friendly')
    )
  );

-- Seed realistic Belagavi reviews for featured events when table is empty
INSERT INTO public.event_reviews (event_id, reviewer_name, rating, crowd_experience, comment, created_at)
SELECT * FROM (
  VALUES
    (
      'karnataka-rajyotsava-belagavi',
      'Rohan Kulkarni',
      5::int2,
      'Packed',
      'Midnight fireworks at Rani Chennamma Circle were unforgettable! Reach by 10:45 PM near College Road to get a clear view before the roads pack up.',
      now() - interval '2 days'
    ),
    (
      'karnataka-rajyotsava-belagavi',
      'Sneha Patil',
      5::int2,
      'Well-Organized',
      'Loved the Bhuvaneshwari Rath and Dollu Kunitha troupes along Kirloskar Road. Barricading and volunteer water stalls made the crowd flow smoothly.',
      now() - interval '5 days'
    ),
    (
      'karnataka-rajyotsava-belagavi',
      'Aditya Deshpande',
      4::int2,
      'Packed',
      'Incredible yellow-and-red energy across the city. Park near Sardar Ground outer bays because two-wheelers fill up fast near CBT.',
      now() - interval '8 days'
    ),
    (
      'belagavi-ganeshotsav-shobha-yatra',
      'Prashant Joshi',
      5::int2,
      'Packed',
      'Dhol-tasha pathaks at Hutatma Chowk gave goosebumps. Ramdev Galli balcony spots fill by 7 PM, so plan your viewing spot early.',
      now() - interval '3 days'
    ),
    (
      'belagavi-ganeshotsav-shobha-yatra',
      'Meera Nadkarni',
      4::int2,
      'Well-Organized',
      'Stunning tableaux from Shahapur and Tilakwadi mandals. Police diversions on Old PB Road kept emergency lanes clear all night.',
      now() - interval '6 days'
    ),
    (
      'vaccine-depot-kunda-craft-mela',
      'Kavita Chougule',
      5::int2,
      'Family-Friendly',
      'Warm Belagavi Kunda tastings, handloom stalls, and open lawns at Vaccine Depot—super comfortable for grandparents and kids.',
      now() - interval '1 day'
    ),
    (
      'vaccine-depot-kunda-craft-mela',
      'Siddharth Angadi',
      4::int2,
      'Manageable',
      'Easy parking right near the Congress Road gate in the morning. Evening folk performances near the central stage were a highlight.',
      now() - interval '4 days'
    ),
    (
      'aura-git-college-fest',
      'Tanvi Patil',
      5::int2,
      'Well-Organized',
      'Pro-night lighting and sound at the KLS GIT open-air amphitheater were top-notch! Shuttle drops from Udyambag gate saved a lot of walking.',
      now() - interval '2 days'
    ),
    (
      'aura-git-college-fest',
      'Nikhil Savant',
      4::int2,
      'Packed',
      'Battle of Bands and hackathon stalls drew a huge crowd from colleges across Belagavi. Carry your student ID for quick gate entry.',
      now() - interval '7 days'
    ),
    (
      'kumar-gandharva-sangeet-sabha',
      'Vidya Gokhale',
      5::int2,
      'Family-Friendly',
      'Acoustics inside Kumar Gandharva Rangamandir were pristine. Early morning raga session with filter coffee outside was pure bliss.',
      now() - interval '3 days'
    ),
    (
      'kumar-gandharva-sangeet-sabha',
      'Aniruddha Bhat',
      5::int2,
      'Manageable',
      'Calm, attentive audience and punctual stage timings. Club Road parking bays are plenty if you arrive 20 minutes before the recital.',
      now() - interval '9 days'
    )
) AS seed(event_id, reviewer_name, rating, crowd_experience, comment, created_at)
WHERE NOT EXISTS (SELECT 1 FROM public.event_reviews LIMIT 1);
