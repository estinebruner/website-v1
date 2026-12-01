# Maintaining the Press page

Open Payload Admin → Website content → Press coverage → Create new.

1. Enter a short headline, source, original HTTPS link, and a brief summary.
2. Choose Article / news, YouTube video, Podcast, or LinkedIn highlight.
3. Add the original publication date when known; do not guess.
4. For a LinkedIn entry, paste a specific public post URL and choose Post or Repost.
5. Mark an article Featured to place it in the lead-story position. If several
   articles are featured, the newest one is used.
6. Save a draft to review privately, then Publish when ready.

Published items appear in their corresponding section, newest dated items first.
The page is cached and hooks invalidate `/press` and the `press-coverage` cache
tag on edits, publication changes, and deletion. No code or site rebuild is
normally required for Admin changes after the site's initial Publish.

CLI imports run outside Next's request context. If the import warns that cache
invalidation is unavailable, Publish the site to refresh its build-time cache.

YouTube and podcast links open their source sites; no tracking embeds load
automatically. LinkedIn entries are curated cards, not a live feed or an API
integration. Add post/repost links manually and update or unpublish them when
needed. The company-page link always takes visitors to LinkedIn for current
activity, subject to LinkedIn's own sign-in requirements.

External coverage uses attributed, paraphrased descriptions, not reproduced
articles. Some publishers require subscriptions. Verify availability before
publishing. Broken or unverified source links should remain drafts.
