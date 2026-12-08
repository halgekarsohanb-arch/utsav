import { createClient } from '@supabase/supabase-js';
import { getCategoryFallbackImage } from '../data/belagaviEvents';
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

  return {
    id: row.slug || row.id,
    dbId: row.id,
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
          thumbnailUrl: row.video_reel.thumbnailUrl || cover
        }
      : null,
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
