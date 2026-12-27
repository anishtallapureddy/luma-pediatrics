/**
 * Hand-picked Google reviews for Luma Pediatrics (McKinney, TX).
 *
 * Quotes are verbatim excerpts from public 5-star Google reviews, chosen by the
 * practice; "…" marks omitted text. `reviewCountLabel` rounds down so the site
 * stays accurate as new reviews arrive. Update `reviewCount`, `rating` and
 * `asOfDate` together after checking the Google Business Profile.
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
  reviewCount: 22,
  asOfDate: '2026-12-26',
  googleReviewsUrl: GOOGLE_REVIEWS_URL,
  reviews: [
    {
      author: 'Elina K.',
      rating: 5,
      highlight: 'A pediatrician I can trust',
      quote:
        'She always takes the time to listen to my concerns, answer my questions and never makes me feel rushed!! I truly trust her and appreciate how genuinely caring, gentle, and attentive she is with my daughter. … As a first-time mom, having a pediatrician I can trust means so much to me.',
    },
    {
      author: 'Poorna K.',
      rating: 5,
      highlight: 'From first baby to second',
      quote:
        'She treats every child with so much love, attention, and care. I have been with her for the past three years, starting with my first baby, and now I have brought my second baby to her as well. I truly appreciate the care and support she provides to every child.',
    },
    {
      author: 'Ulises H.',
      rating: 5,
      highlight: 'Warm, calm office',
      quote:
        'I came in expecting a normal doctor experience but left with so much more! Dr. Praveena was amazing with my little guy!! Her and the staff made us feel like we weren’t even in a doctors office. The decorations were also really well thought out. 10/10 recommend!',
    },
  ],
};

/** Shown on the H-E-B landing page, separately from the main three. */
export const HEB_REVIEW = {
  author: 'Sumana I.',
  quote:
    'The office itself is beautiful, welcoming, and clean, and the staff was friendly and attentive. It is evident that Dr. T genuinely cares for her patients.',
};

/** Shown on the sick visits page; a verbatim excerpt from Elina K.'s review above. */
export const SICK_VISIT_REVIEW = {
  author: 'Elina K.',
  quote:
    'She always takes the time to listen to my concerns, answer my questions and never makes me feel rushed!!',
};

/** 22 -> "20+", so a published count is never higher than the real one. */
export const reviewCountLabel = (count: number): string =>
  count < 10 ? String(count) : `${Math.floor(count / 10) * 10}+`;
