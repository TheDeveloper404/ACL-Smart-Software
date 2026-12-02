'use client';

import { useSyncExternalStore } from 'react';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import TrackContactClicks from './TrackContactClicks';
import { analyticsBeforeSend, consentSnapshot, speedInsightsBeforeSend, subscribeConsent } from '@/lib/consent';

// Pe server și la hidratare: nimic permis. Scripturile se injectează doar după montare, pe scop.
const serverConsent = () => '';

export default function ConsentAnalytics() {
  const allowed = useSyncExternalStore(subscribeConsent, consentSnapshot, serverConsent).split(',');
  return <>
    {allowed.includes('analytics') && <><Analytics beforeSend={analyticsBeforeSend} /><TrackContactClicks /></>}
    {allowed.includes('performance') && <SpeedInsights beforeSend={speedInsightsBeforeSend} />}
  </>;
}
