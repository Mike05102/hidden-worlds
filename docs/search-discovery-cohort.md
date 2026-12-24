# Search discovery: controlled priority cohort

As of 2026-12-24, public XML and plain-text sitemaps both returned HTTP 200, with XML and repository mirror byte-identical. Earlier Search Console checks reported direct sitemap fetch failure, a readable raw mirror, a successful smartphone live URL test, and only the Japanese homepage indexed. A live page test is not a historic fetch record and successful sitemap reading is not indexing. Keep existing XML, media, and mirror discovery; advertise the existing equivalent text sitemap as a fallback. No new URLs or repeated request for indexing.

Official references:
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- https://developers.google.com/search/help/crawling-index-faq
- https://support.google.com/webmasters/answer/9012289/
- https://www.indexnow.org/documentation
- https://www.bing.com/indexnow/getstarted

IndexNow ownership is a deliberately public text file; not a password or secret. The planner in `tools/indexnow-plan.py` is read-only and does not POST. Use only after both before/after public releases include the ownership file. It rejects noncanonical paths and over ten URLs, skips unchanged main content/title/description, and requires exact current public bytes. Verify a previous public release before storing the baseline build. Do not notify all historical URLs or repeat identical notifications. An HTTP notification receipt would not guarantee indexing; Google indexing remains independently measured. For genuinely updated pages in a later release, use the official endpoint only after reviewing the verified payload and confirming the release is authorised.

## Japanese-first cohort (six existing URLs)

| Route | Intent hypothesis |
|---|---|
| /start/ | 大人の趣味探し・何から始めるか |
| /start/at-home/ | 家でできる趣味 |
| /start/low-cost/ | お金のかからない趣味 |
| /guides/moss-terrarium/containers/ | 苔テラリウムの容器・キット選び |
| /guides/book-nook/kit-selection/ | ブックヌックの入門キット |
| /guides/rc-crawling/first-obstacle/ | RCクローラーの最初の道具と体験 |

Secondary English comparison: /en/start/ and /en/guides/moss-terrarium/containers/. These are intent hypotheses, not verified search-volume rankings. For each route record Search Console index status and reason, impressions and clicks for the same date range, plus organic referral visits if accessible; for gear guides compare actual official affiliate tracked clicks/orders separately. Never count test navigation as customer traffic. Reassess on a later Search Console reporting day before changing content in response to sparse metrics. Keep the URL set stable to evaluate the result.
