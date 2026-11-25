import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabasePublishableKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabasePublishableKey)
  : null;

export function mapDbEventToUi(row) {
  return {
    id: row.slug || row.id,
    dbId: row.id,
    title: row.title,
    localTag: row.local_tag || '',
    category: row.category,
    status: row.status || 'Upcoming',
    featured: Boolean(row.featured),
    dateLabel: row.date_label,
    startDateISO: row.start_date,
    timings: row.timings,
    neighborhood: row.neighborhood,
    venueName: row.venue_name,
    exactCrowdLocation: row.exact_crowd_location,
    coordinates:
      row.latitude != null && row.longitude != null
        ? { lat: Number(row.latitude), lng: Number(row.longitude) }
        : { lat: 15.8497, lng: 74.4977 },
    zoneId: row.zone_id || 'zone-tilakwadi',
    crowdLevel: row.crowd_level || 'Moderate',
    expectedAttendance: row.expected_attendance || 'Community Gathering',
    entryFee: row.entry_fee || 'Free Public Access',
    organizer: row.organizer || 'Local Belagavi Residents',
    viewingTips: Array.isArray(row.viewing_tips) ? row.viewing_tips : [],
    parkingInfo: row.parking_info || 'Standard neighborhood parking around venue.',
    summary: row.summary || '',
    schedule: Array.isArray(row.schedule) ? row.schedule : [],
    processionRoute: Array.isArray(row.procession_route) ? row.procession_route : null,
    coverImage: row.cover_image || '/images/ganesh-yatra.svg',
    gallery: Array.isArray(row.gallery) ? row.gallery : [],
    videoReel: row.video_reel || null,
    source: row.source || 'curated'
  };
}

export async function fetchBelagaviEvents() {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .eq('is_published', true)
    .order('featured', { ascending: false })
    .order('start_date', { ascending: true });

  if (error) {
    throw error;
  }
  return (data || []).map(mapDbEventToUi);
}

const NEIGHBORHOOD_TO_ZONE = {
  Tilakwadi: { zoneId: 'zone-tilakwadi', lat: 15.8384, lng: 74.5046 },
  'Shahapur & Kapileshwar': { zoneId: 'zone-shahapur', lat: 15.8548, lng: 74.5139 },
  'Camp & Fort Area': { zoneId: 'zone-fort', lat: 15.8623, lng: 74.5061 },
  Udyambag: { zoneId: 'zone-udyambag', lat: 15.8147, lng: 74.4872 },
  'Nehru Nagar': { zoneId: 'zone-nehru', lat: 15.8691, lng: 74.5072 },
  'Sadashiv Nagar': { zoneId: 'zone-nehru', lat: 15.8691, lng: 74.5072 },
  'Suvarna Soudha / Halaga': { zoneId: 'zone-soudha', lat: 15.8398, lng: 74.5976 },
  'Rajhansgad / Yellur': { zoneId: 'zone-rajhansgad', lat: 15.7641, lng: 74.5441 }
};

export async function submitCommunityEvent(formValues) {
  if (!supabase) {
    throw new Error('Supabase client is not configured.');
  }

  const slugBase = formValues.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 48);
  const slug = `${slugBase || 'belagavi-event'}-${Date.now().toString(36)}`;
  const geo = NEIGHBORHOOD_TO_ZONE[formValues.neighborhood] || {
    zoneId: 'zone-tilakwadi',
    lat: 15.8497,
    lng: 74.4977
  };

  const payload = {
    slug,
    title: formValues.title.trim(),
    local_tag: `Community Submitted · ${formValues.neighborhood}`,
    category: formValues.category,
    status: 'Upcoming',
    featured: false,
    date_label: formValues.dateLabel.trim() || 'Dec 22, 2026',
    start_date: formValues.startDateISO || '2026-12-22',
    timings: formValues.timings.trim() || '6:00 PM – 9:30 PM',
    neighborhood: formValues.neighborhood,
    venue_name: formValues.venueName.trim(),
    exact_crowd_location:
      formValues.exactCrowdLocation.trim() ||
      `${formValues.venueName.trim()}, ${formValues.neighborhood}, Belagavi`,
    latitude: geo.lat,
    longitude: geo.lng,
    zone_id: geo.zoneId,
    crowd_level: formValues.crowdLevel || 'Moderate',
    expected_attendance: formValues.expectedAttendance?.trim() || 'Community Gathering',
    entry_fee: formValues.entryFee?.trim() || 'Free Public Entry',
    organizer: formValues.organizer.trim() || 'Local Belagavi Residents',
    contact_email: formValues.contactEmail?.trim() || null,
    contact_phone: formValues.contactPhone?.trim() || null,
    viewing_tips: ['Community-submitted listing. Arrive 20 minutes before start time.'],
    parking_info: formValues.parkingInfo?.trim() || 'Standard neighborhood parking around venue.',
    summary:
      formValues.summary.trim() ||
      'Community-submitted Belagavi cultural gathering and neighborhood celebration.',
    schedule: [
      {
        time: formValues.timings.split('–')[0]?.trim() || '6:00 PM',
        title: 'Program Begins',
        spot: formValues.venueName.trim()
      }
    ],
    cover_image: '/images/ganesh-yatra.svg',
    gallery: [
      {
        url: '/images/ganesh-yatra.svg',
        caption: `${formValues.title.trim()} at ${formValues.venueName.trim()}`
      }
    ],
    video_reel: {
      title: `${formValues.title.trim()} Preview`,
      duration: '01:20',
      highlights: ['Community stage & venue spotlight']
    },
    source: 'community',
    is_published: true
  };

  const { data, error } = await supabase
    .from('events')
    .insert(payload)
    .select('*')
    .single();

  if (error) {
    throw error;
  }

  return mapDbEventToUi(data);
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
