<wizard-report>
# PostHog post-wizard report

The wizard has completed a deep integration of PostHog analytics into the DevEvent Next.js App Router project. The following changes were made:

- **`instrumentation-client.ts`** (new file): Initializes PostHog on the client side using the Next.js 15.3+ `instrumentation-client.ts` pattern. Configures the PostHog key and host from environment variables, enables automatic exception/error tracking via `capture_exceptions: true`, routes all analytics through a local reverse proxy (`/ingest`), and enables debug mode in development.
- **`next.config.ts`** (updated): Added PostHog reverse proxy rewrites (`/ingest/*` → `https://us.i.posthog.com/*` and `/ingest/static/*` → `https://us-assets.i.posthog.com/static/*`) and set `skipTrailingSlashRedirect: true` for compatibility with PostHog's API.
- **`components/Explorebtn.tsx`** (updated): Added `posthog.capture('explore_events_clicked')` to the button's click handler. Marks the top of the event discovery funnel.
- **`components/EventCard.tsx`** (updated): Added `'use client'` directive and `posthog.capture('event_card_clicked', { event_title, event_slug, event_location, event_date })` on click. Captures which events users are most interested in.
- **`components/Navbar.tsx`** (updated): Added `'use client'` directive and `posthog.capture('nav_link_clicked', { label, href })` on each navigation link click. Tracks where users navigate.
- **`.env.local`** (new): Created with `NEXT_PUBLIC_POSTHOG_KEY` and `NEXT_PUBLIC_POSTHOG_HOST` environment variables (covered by `.gitignore`).

| Event Name | Description | File |
|---|---|---|
| `explore_events_clicked` | User clicks the "Explore Events" button on the homepage to scroll to the events section | `components/Explorebtn.tsx` |
| `event_card_clicked` | User clicks on an event card to view event details (captures title, slug, location, date) | `components/EventCard.tsx` |
| `nav_link_clicked` | User clicks a navigation link (Home, Events, or Create Event), with label and href properties | `components/Navbar.tsx` |

## Next steps

We've built some insights and a dashboard for you to keep an eye on user behavior, based on the events we just instrumented:

- 📊 **Dashboard — Analytics basics**: https://us.posthog.com/project/324268/dashboard/1310137
- 📈 **User Engagement Trends** (daily explore + event card clicks): https://us.posthog.com/project/324268/insights/tF777o3R
- 🔽 **Event Discovery Funnel** (explore → event card click conversion): https://us.posthog.com/project/324268/insights/WLpfWP5m
- 🧭 **Nav Link Clicks by Destination** (breakdown by href): https://us.posthog.com/project/324268/insights/5aT1xpYF
- 🏆 **Top Clicked Events** (breakdown by event slug): https://us.posthog.com/project/324268/insights/noomfQNY
- 👥 **Daily Active Users** (unique users per day): https://us.posthog.com/project/324268/insights/haaj53KM

### Agent skill

We've left an agent skill folder in your project. You can use this context for further agent development when using Claude Code. This will help ensure the model provides the most up-to-date approaches for integrating PostHog.

</wizard-report>
