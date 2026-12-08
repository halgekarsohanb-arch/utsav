import { createClient } from '@supabase/supabase-js';
import { getCategoryFallbackImage, INITIAL_EVENTS } from '../data/belagaviEvents';
import { normalizeCrowdLevel } from '../utils/calendar';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabasePublishableKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabasePublishableKey)
  : null;

export function mapDbEventToUi(row) {
  const fallbackImg = getCategoryFallbackImage(row.category);
  const cover =
    row.cover_image && !row.cover_image.endsWith('.svg') ? row.cover_image : fallbackImg;
  const localMatch = INITIAL_EVENTS.find((ev) => ev.id === (row.slug || row.id));

  return {
    id: row.slug || row.id,
    dbId: row.id,
    crazeScore: Number(row.craze_score ?? localMatch?.crazeScore ?? 60),
    crazeBadge: row.craze_badge || localMatch?.crazeBadge || null,
    title: row.title,
    titleKn: row.title_kn || row.local_tag || row.title,
    localTag: row.local_tag || '',
    category: row.category,
    status: row.status || 'Upcoming',
    featured: Boolean(row.featured),
    dateLabel: row.date_label,
    startDateISO: row.start_date,
    endDateISO: row.end_date || row.start_date,
    startTime: row.start_time || '',
    endTime: row.end_time || '',
    timings: row.timings,
    neighborhood: row.neighborhood,
    venueName: row.venue_name,
    exactCrowdLocation: row.exact_crowd_location,
    coordinates:
      row.latitude != null && row.longitude != null
        ? { lat: Number(row.latitude), lng: Number(row.longitude) }
        : { lat: 15.8497, lng: 74.4977 },
    zoneId: row.zone_id || 'zone-tilakwadi',
    crowdLevel: normalizeCrowdLevel(row.crowd_level),
    expectedAttendance: row.expected_attendance || 'Community Gathering',
    entryFee: row.entry_fee || 'Free Public Access',
    organizer: row.organizer || 'Local Belagavi Residents',
    viewingTips: Array.isArray(row.viewing_tips) ? row.viewing_tips : [],
    parkingInfo: row.parking_info || 'Standard neighborhood parking around venue.',
    summary: row.summary || '',
    summaryKn: row.summary_kn || row.summary || '',
    schedule: Array.isArray(row.schedule) ? row.schedule : [],
    processionRoute: Array.isArray(row.procession_route) ? row.procession_route : null,
    coverImage: cover,
    gallery:
      Array.isArray(row.gallery) && row.gallery.length > 0
        ? row.gallery.map((g) => ({
            ...g,
            url: g?.url && !g.url.endsWith('.svg') ? g.url : cover
          }))
        : [{ url: cover, caption: row.title }],
    videoReel: row.video_reel
      ? {
          ...row.video_reel,
          thumbnailUrl: row.video_reel.thumbnailUrl || cover,
          instagramUrl: row.video_reel.instagramUrl || localMatch?.videoReel?.instagramUrl || null,
          embedUrl: row.video_reel.embedUrl || localMatch?.videoReel?.embedUrl || null
        }
      : localMatch?.videoReel || null,
    source: row.source || 'curated'
  };
}

export async function fetchBelagaviEvents() {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .eq('is_published', true)
    .order('craze_score', { ascending: false })
    .order('start_date', { ascending: false });

  if (error) {
    throw error;
  }
  return (data || []).map(mapDbEventToUi);
}

export async function uploadPendingEventImage(file) {
  if (!supabase || !file) return null;

  const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '');
  const safeBase = file.name
    .replace(/\.[^.]+$/, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .slice(0, 32);
  const path = `submissions/${Date.now()}-${safeBase || 'event'}.${ext || 'jpg'}`;

  const { error } = await supabase.storage.from('event-media').upload(path, file, {
    contentType: file.type || 'image/jpeg',
    upsert: false
  });

  if (error) {
    throw error;
  }

  const { data } = supabase.storage.from('event-media').getPublicUrl(path);
  return data?.publicUrl || null;
}

export async function submitPendingEvent(formValues) {
  if (!supabase) {
    throw new Error('Supabase client is not configured.');
  }

  let imageUrl = null;
  if (formValues.imageFile) {
    imageUrl = await uploadPendingEventImage(formValues.imageFile);
  }

  const formatTime12h = (hhmm) => {
    if (!hhmm || !hhmm.includes(':')) return hhmm;
    const [hStr, mStr] = hhmm.split(':');
    const h = parseInt(hStr, 10);
    const period = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return `${h12}:${mStr} ${period}`;
  };

  const timings = `${formatTime12h(formValues.startTime)} – ${formatTime12h(formValues.endTime)}`;

  const payload = {
    title: formValues.title.trim(),
    category: formValues.category,
    neighborhood: formValues.neighborhood,
    venue_name: formValues.venueName.trim(),
    exact_crowd_location:
      formValues.exactCrowdLocation.trim() ||
      `${formValues.venueName.trim()}, ${formValues.neighborhood}, Belagavi`,
    start_date: formValues.startDate,
    end_date: formValues.endDate || formValues.startDate,
    start_time: formValues.startTime,
    end_time: formValues.endTime,
    timings,
    crowd_level: formValues.crowdLevel || 'Moderate',
    expected_attendance: formValues.expectedAttendance?.trim() || 'Community Gathering',
    organizer: formValues.organizer.trim(),
    contact_email: formValues.contactEmail.trim(),
    contact_phone: formValues.contactPhone?.trim() || null,
    image_url: imageUrl || getCategoryFallbackImage(formValues.category),
    summary:
      formValues.summary.trim() ||
      'Community-submitted Belagavi cultural gathering awaiting admin review.',
    status: 'pending'
  };

  // Write-only insert into pending_events for admin approval
  const { error } = await supabase.from('pending_events').insert(payload);

  if (error) {
    throw error;
  }

  return {
    title: payload.title,
    status: 'pending',
    imageUrl: payload.image_url,
    timings: payload.timings
  };
}

export async function submitInquiry(formValues) {
  if (!supabase) {
    throw new Error('Supabase client is not configured.');
  }

  const payload = {
    full_name: formValues.fullName.trim(),
    email: formValues.email.trim(),
    phone: formValues.phone?.trim() || null,
    neighborhood: formValues.neighborhood || 'Belagavi City',
    inquiry_type: formValues.inquiryType || 'General Question',
    related_event_slug: formValues.relatedEventSlug || null,
    subject: formValues.subject.trim(),
    message: formValues.message.trim(),
    preferred_contact: formValues.preferredContact || 'Email',
    status: 'new'
  };

  // Write-only insert: inquiries table protects PII by disallowing public SELECT
  const { error } = await supabase.from('inquiries').insert(payload);

  if (error) {
    throw error;
  }
}

const REVIEWS_STORAGE_KEY = 'utsav_event_reviews';
const REVIEW_COOLDOWN_KEY = 'utsav_review_cooldown_v1';
const ALLOWED_CROWD_VIBES = ['Manageable', 'Packed', 'Well-Organized', 'Family-Friendly'];

const SEED_REVIEWS = [
  {
    id: 'seed-rajyotsava-1',
    eventId: 'karnataka-rajyotsava-belagavi',
    reviewerName: 'Rohan Kulkarni',
    rating: 5,
    crowdExperience: 'Packed',
    comment:
      'Midnight fireworks at Rani Chennamma Circle were unforgettable! Reach by 10:45 PM near College Road to get a clear view before the roads pack up.',
    createdAt: new Date(Date.now() - 2 * 86400000).toISOString()
  },
  {
    id: 'seed-rajyotsava-2',
    eventId: 'karnataka-rajyotsava-belagavi',
    reviewerName: 'Sneha Patil',
    rating: 5,
    crowdExperience: 'Well-Organized',
    comment:
      'Loved the Bhuvaneshwari Rath and Dollu Kunitha troupes along Kirloskar Road. Barricading and volunteer water stalls made the crowd flow smoothly.',
    createdAt: new Date(Date.now() - 5 * 86400000).toISOString()
  },
  {
    id: 'seed-rajyotsava-3',
    eventId: 'karnataka-rajyotsava-belagavi',
    reviewerName: 'Aditya Deshpande',
    rating: 4,
    crowdExperience: 'Packed',
    comment:
      'Incredible yellow-and-red energy across the city. Park near Sardar Ground outer bays because two-wheelers fill up fast near CBT.',
    createdAt: new Date(Date.now() - 8 * 86400000).toISOString()
  },
  {
    id: 'seed-ganeshotsav-1',
    eventId: 'belagavi-ganeshotsav-shobha-yatra',
    reviewerName: 'Prashant Joshi',
    rating: 5,
    crowdExperience: 'Packed',
    comment:
      'Dhol-tasha pathaks at Hutatma Chowk gave goosebumps. Ramdev Galli balcony spots fill by 7 PM, so plan your viewing spot early.',
    createdAt: new Date(Date.now() - 3 * 86400000).toISOString()
  },
  {
    id: 'seed-ganeshotsav-2',
    eventId: 'belagavi-ganeshotsav-shobha-yatra',
    reviewerName: 'Meera Nadkarni',
    rating: 4,
    crowdExperience: 'Well-Organized',
    comment:
      'Stunning tableaux from Shahapur and Tilakwadi mandals. Police diversions on Old PB Road kept emergency lanes clear all night.',
    createdAt: new Date(Date.now() - 6 * 86400000).toISOString()
  },
  {
    id: 'seed-kunda-1',
    eventId: 'vaccine-depot-kunda-craft-mela',
    reviewerName: 'Kavita Chougule',
    rating: 5,
    crowdExperience: 'Family-Friendly',
    comment:
      'Warm Belagavi Kunda tastings, handloom stalls, and open lawns at Vaccine Depot—super comfortable for grandparents and kids.',
    createdAt: new Date(Date.now() - 1 * 86400000).toISOString()
  },
  {
    id: 'seed-kunda-2',
    eventId: 'vaccine-depot-kunda-craft-mela',
    reviewerName: 'Siddharth Angadi',
    rating: 4,
    crowdExperience: 'Manageable',
    comment:
      'Easy parking right near the Congress Road gate in the morning. Evening folk performances near the central stage were a highlight.',
    createdAt: new Date(Date.now() - 4 * 86400000).toISOString()
  },
  {
    id: 'seed-aura-1',
    eventId: 'aura-git-college-fest',
    reviewerName: 'Tanvi Patil',
    rating: 5,
    crowdExperience: 'Well-Organized',
    comment:
      'Pro-night lighting and sound at the KLS GIT open-air amphitheater were top-notch! Shuttle drops from Udyambag gate saved a lot of walking.',
    createdAt: new Date(Date.now() - 2 * 86400000).toISOString()
  },
  {
    id: 'seed-aura-2',
    eventId: 'aura-git-college-fest',
    reviewerName: 'Nikhil Savant',
    rating: 4,
    crowdExperience: 'Packed',
    comment:
      'Battle of Bands and hackathon stalls drew a huge crowd from colleges across Belagavi. Carry your student ID for quick gate entry.',
    createdAt: new Date(Date.now() - 7 * 86400000).toISOString()
  },
  {
    id: 'seed-sangeet-1',
    eventId: 'kumar-gandharva-sangeet-sabha',
    reviewerName: 'Vidya Gokhale',
    rating: 5,
    crowdExperience: 'Family-Friendly',
    comment:
      'Acoustics inside Kumar Gandharva Rangamandir were pristine. Early morning raga session with filter coffee outside was pure bliss.',
    createdAt: new Date(Date.now() - 3 * 86400000).toISOString()
  },
  {
    id: 'seed-sangeet-2',
    eventId: 'kumar-gandharva-sangeet-sabha',
    reviewerName: 'Aniruddha Bhat',
    rating: 5,
    crowdExperience: 'Manageable',
    comment:
      'Calm, attentive audience and punctual stage timings. Club Road parking bays are plenty if you arrive 20 minutes before the recital.',
    createdAt: new Date(Date.now() - 9 * 86400000).toISOString()
  }
];

function sanitizeReviewText(value, maxLen) {
  return String(value || '')
    .replace(/[<>]/g, '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function mapDbReviewToUi(row) {
  return {
    id: row.id,
    eventId: row.event_id,
    reviewerName: row.reviewer_name,
    rating: Number(row.rating),
    crowdExperience: row.crowd_experience || null,
    comment: row.comment,
    createdAt: row.created_at
  };
}

function readLocalReviews() {
  try {
    const raw = localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(SEED_REVIEWS));
      return [...SEED_REVIEWS];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...SEED_REVIEWS];
  } catch {
    return [...SEED_REVIEWS];
  }
}

function writeLocalReviews(reviews) {
  try {
    localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
  } catch {
    // Ignore storage quota errors
  }
}

export function buildReviewSummariesFromList(reviews) {
  const acc = {};
  for (const r of reviews) {
    const eid = r.eventId || r.event_id;
    const score = Math.min(5, Math.max(1, Math.round(Number(r.rating) || 0)));
    if (!eid || !score) continue;
    if (!acc[eid]) {
      acc[eid] = {
        sum: 0,
        count: 0,
        breakdown: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
      };
    }
    acc[eid].sum += score;
    acc[eid].count += 1;
    acc[eid].breakdown[score] += 1;
  }

  const summaries = {};
  for (const [eid, entry] of Object.entries(acc)) {
    summaries[eid] = {
      average: Number((entry.sum / entry.count).toFixed(1)),
      count: entry.count,
      breakdown: entry.breakdown
    };
  }
  return summaries;
}

export async function fetchEventReviews(eventId) {
  if (!eventId) return [];

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('event_reviews')
        .select('*')
        .eq('event_id', eventId)
        .order('created_at', { ascending: false });

      if (!error && Array.isArray(data)) {
        return data.map(mapDbReviewToUi);
      }
    } catch {
      // Fallback to local reviews when offline
    }
  }

  return readLocalReviews()
    .filter((r) => r.eventId === eventId)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export async function fetchAllReviewSummaries() {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('event_reviews')
        .select('event_id, rating');

      if (!error && Array.isArray(data)) {
        return buildReviewSummariesFromList(data);
      }
    } catch {
      // Fallback to local reviews when offline
    }
  }

  return buildReviewSummariesFromList(readLocalReviews());
}

export async function submitEventReview({
  eventId,
  reviewerName,
  rating,
  crowdExperience,
  comment
}) {
  const cleanEventId = sanitizeReviewText(eventId, 120);
  const cleanName = sanitizeReviewText(reviewerName, 60);
  const cleanComment = sanitizeReviewText(comment, 400);
  const cleanRating = Math.round(Number(rating));
  const cleanVibe = ALLOWED_CROWD_VIBES.includes(crowdExperience) ? crowdExperience : null;

  if (!cleanEventId) {
    throw new Error('Invalid event reference.');
  }
  if (cleanName.length < 2) {
    throw new Error('Please enter your name (at least 2 characters).');
  }
  if (!Number.isInteger(cleanRating) || cleanRating < 1 || cleanRating > 5) {
    throw new Error('Please select a star rating between 1 and 5.');
  }
  if (cleanComment.length < 4) {
    throw new Error('Please write a short review (at least 4 characters).');
  }

  // Basic duplicate & spam cooldown check per event
  try {
    const rawGuard = localStorage.getItem(REVIEW_COOLDOWN_KEY);
    const guard = rawGuard ? JSON.parse(rawGuard) : {};
    const lastEntry = guard[cleanEventId];
    const nowMs = Date.now();
    if (lastEntry) {
      if (nowMs - lastEntry.timestamp < 20000) {
        throw new Error('Please wait a few seconds before posting another review for this event.');
      }
      const signature = `${cleanName.toLowerCase()}::${cleanComment.toLowerCase()}`;
      if (lastEntry.signature === signature && nowMs - lastEntry.timestamp < 5 * 60 * 1000) {
        throw new Error('This review looks identical to one you just submitted.');
      }
    }
  } catch (err) {
    if (err?.message?.includes('wait a few seconds') || err?.message?.includes('identical')) {
      throw err;
    }
  }

  const recordGuard = () => {
    try {
      const rawGuard = localStorage.getItem(REVIEW_COOLDOWN_KEY);
      const guard = rawGuard ? JSON.parse(rawGuard) : {};
      guard[cleanEventId] = {
        timestamp: Date.now(),
        signature: `${cleanName.toLowerCase()}::${cleanComment.toLowerCase()}`
      };
      localStorage.setItem(REVIEW_COOLDOWN_KEY, JSON.stringify(guard));
    } catch {
      // Ignore storage errors
    }
  };

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('event_reviews')
        .insert({
          event_id: cleanEventId,
          reviewer_name: cleanName,
          rating: cleanRating,
          crowd_experience: cleanVibe,
          comment: cleanComment
        })
        .select('*')
        .single();

      if (!error && data) {
        recordGuard();
        return mapDbReviewToUi(data);
      }
    } catch {
      // Fallback to local storage if offline
    }
  }

  const localReview = {
    id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    eventId: cleanEventId,
    reviewerName: cleanName,
    rating: cleanRating,
    crowdExperience: cleanVibe,
    comment: cleanComment,
    createdAt: new Date().toISOString()
  };

  const existing = readLocalReviews();
  writeLocalReviews([localReview, ...existing]);
  recordGuard();
  return localReview;
}
