/**
 * Phase 0 lock for Northline Collision.
 * Keep these facts as written. Do not invent a street, public email, rating,
 * years in business, certifications, insurer list, or before/after photos.
 */

export const shop = {
  name: 'Northline Collision',
  phoneDisplay: '(555) 123-4567',
  phoneTel: 'tel:+15551234567',
  hours: 'Mon–Fri 8am–5pm',
  place: 'Springfield, MA',
  serviceArea: 'Western MA',
  warranty: '12-month workmanship warranty',
  replyWindow: 'Reply within 1 business day',
  /**
   * City-level directions until a street address exists.
   * Swap this URL when the shop supplies one.
   */
  directionsHref: 'https://www.google.com/maps/search/?api=1&query=Springfield%2C%20MA',
} as const;

/** One customer path. Walk-ins are the exception, stated once under the hero button. */
export const path = {
  hero:
    'We inspect the damage, explain what needs fixing, and give you a written breakdown before any work begins. Request a time, then come in for the inspection.',
  walkIn: 'Walk-ins are welcome Mon–Fri, 8am–5pm.',
  estimateIntro:
    'Every estimate is a real inspection, not a guess. Request a time, then come in and we will walk through the damage with you.',
  formIntro:
    'Tell us about your vehicle and the damage. We will call to set a time for the inspection.',
  formFollowUp: 'We will call within one business day to set a time for the inspection.',
  success:
    'We will call within one business day to set a time for your in-shop inspection.',
  close:
    'Request a time for the inspection and a written breakdown. Walk-ins are welcome during shop hours.',
} as const;
