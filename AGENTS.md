<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep the Clay One2One offer in `src/data/clay-course.ts` and render its commercial values from that source; this keeps the page and offer tests aligned when terms change.
- Keep GTM Studio consultation translations separate from the shared paid offer, inheriting the same consultation duration, price and contact URL; primary CTAs and consultation-section buttons in both languages use that contact destination, so offer terms cannot drift between languages.
- Keep English public pages aligned with their Swedish counterparts in section order, layout, offers and behaviour, translating copy and using corresponding English destinations; reuse shared offer data and localise shared presentation components to prevent language drift.
- Resolve header, footer and banner destinations through the shared bidirectional site-language mapping so switching languages retains the current offer or article.
- Use bundled English article translations only when admin-authored English fields are absent; Swedish content and stored posts stay unchanged.
- Exclude every admin and login form from visitor tracking with `data-no-collect="true"`; the site no longer loads HubSpot or syncs contacts to it.
- Keep Clay implementation at `/clay` separate from GTM Studio coaching at `/gtm-studio`; render implementation proof points from `src/data/clay-implementation.ts` so the two offers stay distinct.
- Render the Clay service-options section through the shared localized `ClayServiceOptions` component on both Clay routes so their comparison layout and content stay aligned.
- Reuse `ClayCustomerLogos` on both localized Clay pages so customer assets, scrolling and reduced-motion behavior stay aligned.
- Reuse `src/components/heat-mark.tsx` for lead-heat symbols on offer and promotional pages so their appearance and motion stay consistent.
- Store the shared site banner in a singleton database row with public reads and admin-role-protected writes; settings must apply to all visitors, not browser storage.
- Store course cards by numbered slot in `clay_courses` with public reads and admin-role-protected writes; serve uploaded thumbnails from private storage with renewable signed URLs so no long-lived expiring URLs are stored as content.
- Store the featured course slot in singleton `clay_course_settings` with public reads and admin-only writes; select it without reordering or duplicating course content.
- Keep standalone video pages in their own public leaf routes with the shared site header and text below the embed; this allows direct sharing without adding navigation items.
- Resolve course detail pages with unique title-derived slugs computed in slot order, redirect legacy numeric URLs, and keep numbered slots as storage identity; this preserves existing content while making shared URLs readable. Persist both text columns on the course row; parse YouTube links into allowlisted embed IDs and retain other links as external material.
- Edit course text with Tiptap and serialize prefixed JSON in the existing text columns; render only supported React text nodes and preserve legacy plain text, avoiding stored HTML execution.
- Store course-library email interest in `form_submissions` through a validated server function and list it in the existing admin forms view; reuse the protected submission read path rather than creating a separate inbox.
- Render the locked course teaser as presentation-only content using the shared course-interest dialog; it must not create a playable course or alter stored course slots.
- Share visitor classification between the admin list and daily graph; aggregate paginated event history server-side to avoid truncated counts and preserve earlier admin exclusions. Attribute each visitor to their first recorded pageview's UTM source or external referrer and derive source counts and graph filters from the same aggregation.
- Build visitor contact cards from complete paginated history, keeping browser IDs and joining only unambiguous human email identities; never merge by IP or attach admin/bot histories to recipients, so historical visits remain accurate.
- Count completed forms from persisted submission rows across the existing form tables, not visitor submit/identify events; show them separately from source-filtered traffic because legacy rows have no visitor attribution.
- Aggregate visitor journeys from the same paginated history and classification as traffic statistics; separate sessions and inactivity gaps, normalize page paths, and return source-filtered flows without exposing raw visitor events to the chart.
- Filter journeys by inclusive Stockholm dates after classification.
- Identify visitor companies from form contacts, work-email domains and cached IP-network lookups in `ip_lookups`; treat operator/cloud networks as unidentified rather than guessing.
- Keep personal links admin-only and use opaque capability tokens for public redirects and server-verified event attribution; retain browser attribution only after personalisation consent, and distinguish redirect requests from classified visits because previews and forwarded links cannot prove identity.
- Validate personal-link destinations through the shared schema and preserve absolute URLs for allowlisted external destinations; this prevents external links from accidentally redirecting to the local site.
- Keep direct-link presentation pages as public noindex leaf routes outside site navigation; reuse existing offer data so draft presentations do not create conflicting commercial terms.

- Keep MedTech offering leaf pages aligned with their corresponding SaaS page layout and shared language mapping; sector-specific copy must not change the established presentation.
- Render MedTech commercial scope, price and booking destinations from `src/data/medtech-offer.ts` so the two language versions share the same terms.
- Share the Clay architecture section through `ClayPlaydesc` and its offer data to keep localized presentation and inclusion terms aligned.

- GTM Engineer requests use separate leaf form pages (gtm-engineers_.*) storing to form_submissions with distinct form keys and notifying the owner by email; keeps company and consultant leads apart in admin.
- Render the homepage GTM Engineer section through shared localized HomeGtmEngineers so both languages keep matching layout and destinations.

- Use the shared meeting-booking data and client-only MeetingCalendar for public Cal.com bookings; this keeps the supplied event consistent across languages without scheduling API credentials.

- Render Clayback dot and halftone graphics programmatically from `src/components/clayback-graphics.tsx` with the `cb-*` colour tokens; values are deterministic and rounded so server and browser output match.
- Upload shared admin files straight from the browser to the private `shared-files` bucket with server-issued signed upload tokens, and serve them only through `/f/<token>` redirects to short-lived signed URLs; deleting the row and object revokes the link.
