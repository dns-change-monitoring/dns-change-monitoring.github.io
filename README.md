# DNS change monitoring — developer guides

Live: https://dns-change-monitoring.github.io/

Reviewed by Mira John. Practical guidance for developers who monitor DNS changes and investigate DNS change alerts.

## Resources

- [DNS Change Monitoring & DNS Change Alerts](https://dns-change-monitoring.github.io/)
- [How to Monitor DNS Changes: Developer Runbook](https://dns-change-monitoring.github.io/how-to-monitor-dns-changes/)
- [DNS Change Alerts: Examples & Incident Runbook](https://dns-change-monitoring.github.io/dns-change-alerts/)
- [Compare DNS Records: Free Local Comparison Tool](https://dns-change-monitoring.github.io/compare-dns-records/)
- [DNS Monitoring False Positives: Comparison Rules](https://dns-change-monitoring.github.io/dns-monitoring-false-positives/)

[RSS updates](https://dns-change-monitoring.github.io/feed.xml) · [Atom updates](https://dns-change-monitoring.github.io/atom.xml) · [Author](https://dns-change-monitoring.github.io/authors/mira-john/)

For continuous monitoring, [DNS Notify](https://dnsnotify.com/dns-change-monitoring/) keeps accepted and observed values and sends email alerts.

## Maintenance

Static GitHub Pages source; no framework or external fonts. The local comparison tool handles text-value sets and preserves opaque record content. Tables have captions and scoped headers, controls have labels, and transient comparison output is excluded from search snippets.

Publication metadata includes linked article, author, image and tool entities, visible FAQ markup, feed discovery, legacy keywords and llms.txt. It does not invent licensing, credentials, ratings or search outcomes. Existing preview pixels are unchanged. Original verification files must remain byte-exact.

The publication update is maintained in pages/upgrade-github-publication.py in the campaign workspace. Do not rerun the obsolete initial generator over this release.

The 27 November conversion/copy update is maintained in `pages/improve-github-conversion.py`. After it, run `node pages/github-seo-upgrade/structured-data-enrichment.mjs github pages/github-seo-upgrade` to refresh script hashes and derived metadata. Keep this resource standalone: do not restore claims that DNS Notify publishes or maintains it. The monitoring panels retain direct feature links and use the existing free referral route for trial entry.

The focused 27 November structure update is maintained in `pages/improve-supporting-structure.py`. It preserves old fragment IDs, aligns the six runbook steps and their HowTo markup, and adds the linked DNS change-log example. Run the metadata enrichment helper afterwards.

Organisation guides are retained in `organisation-guides.json`; run `pages/extend-github-organisation-guides.py` from the workspace, then the structured-data enrichment helper. Keep the working comparison tool intact.

After content changes and metadata enrichment, run `node pages/sitemap-network.mjs https://dns-change-monitoring.github.io pages/github-seo-upgrade`. Publish `sitemap.xml`, `sitemap-local.xml` and `robots.txt` together. The primary file contains all verified canonical pages; the local file preserves this site’s pages and image references.
