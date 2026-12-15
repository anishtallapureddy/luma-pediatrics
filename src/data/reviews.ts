/**
 * Verified Google Business Profile reviews for Luma Pediatrics (McKinney, TX).
 *
 * All quotes below are verbatim excerpts from public 5-star Google reviews on
 * Luma Pediatrics' official Google Business Profile. If `GOOGLE_PLACES_API_KEY`
 * and `LUMA_GOOGLE_PLACE_ID` are configured at build time, the rating summary
 * refreshes automatically from the Google Places API (v1) while falling back
 * cleanly to the verified snapshot below.
 */

export interface GoogleReviewItem {
  author: string;
  rating: 5;
  quote: string;
  highlight: string;
  context?: string;
}

export interface GoogleReviewsSnapshot {
  rating: number;
  reviewCount: number;
  asOfDate: string;
  googleReviewsUrl: string;
  reviews: GoogleReviewItem[];
}

export const GOOGLE_REVIEWS_URL =
  'https://www.google.com/maps/place/Luma+Pediatrics/@33.2352763,-96.6321012,17z/data=!4m8!3m7!1s0x864c1311b8d1d733:0x43ed04cb917cb88b!8m2!3d33.2352763!4d-96.6321012!9m1!1b1!16s%2Fg%2F11zyn3kxzd';

export const VERIFIED_GOOGLE_REVIEWS: GoogleReviewsSnapshot = {
  rating: 5.0,
  reviewCount: 11,
  asOfDate: '2026-12-15',
  googleReviewsUrl: GOOGLE_REVIEWS_URL,
  reviews: [
    {
      author: 'Sumana I.',
      rating: 5,
      highlight: 'Easy online booking & kid-friendly care',
      quote:
        'I loved the convenience of being able to complete everything from scheduling and registration to check-in online, right from my phone. The office itself is beautiful, welcoming, and clean, and the staff was friendly and attentive. It is evident that Dr. T genuinely cares for her patients.',
    },
    {
      author: 'Ulises H.',
      rating: 5,
      highlight: 'Warm, calm office',
      quote:
        'I came in expecting a normal doctor experience but left with so much more! Dr. Praveena was amazing with my little guy!! Her and the staff made us feel like we weren’t even in a doctors office. The decorations were also really well thought out. 10/10 recommend!',
    },
    {
      author: 'Sumeet G.',
      rating: 5,
      highlight: '4+ years of trusted care',
      context: 'Google Local Guide',
      quote:
        'My kids have been seeing Dr Praveena for 4+ years. I have been impressed with her ability to diagnose and make kids comfortable while they are being treated. She is patient enough to listen to parents’ concerns and gives adequate time during all my visits.',
    },
  ],
};

let cachedReviews: Promise<GoogleReviewsSnapshot> | null = null;

/**
 * Resolve the Google rating summary at build time.
 * Falls back gracefully to the committed verified snapshot whenever no Places
 * API credentials are configured or if the network call times out.
 */
export function getGoogleReviews(): Promise<GoogleReviewsSnapshot> {
  if (cachedReviews) return cachedReviews;

  cachedReviews = (async () => {
    const apiKey = process.env.GOOGLE_PLACES_API_KEY?.trim();
    const placeId = process.env.LUMA_GOOGLE_PLACE_ID?.trim();
    if (!apiKey || !placeId) {
      return VERIFIED_GOOGLE_REVIEWS;
    }

    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5000);
      const res = await fetch(
        `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
        {
          headers: {
            'X-Goog-Api-Key': apiKey,
            'X-Goog-FieldMask': 'rating,userRatingCount',
          },
          signal: controller.signal,
        },
      );
      clearTimeout(timer);

      if (!res.ok) return VERIFIED_GOOGLE_REVIEWS;
      const data = (await res.json()) as { rating?: number; userRatingCount?: number };
      if (
        typeof data.rating === 'number' &&
        Number.isFinite(data.rating) &&
        typeof data.userRatingCount === 'number' &&
        data.userRatingCount >= VERIFIED_GOOGLE_REVIEWS.reviewCount
      ) {
        return {
          ...VERIFIED_GOOGLE_REVIEWS,
          rating: Number(data.rating.toFixed(1)),
          reviewCount: data.userRatingCount,
          asOfDate: new Date().toISOString().slice(0, 10),
        };
      }
    } catch {
      // Keep build deterministic and resilient when offline or rate-limited
    }

    return VERIFIED_GOOGLE_REVIEWS;
  })();

  return cachedReviews;
}
