---
layout: post
lang: en
permalink: /en/blog/website-launch-checklist/
alt_url: /blog/cheklist-predi-puskane-na-sait/
title: "Website Launch Checklist: 25 Checks from a QA Engineer | LifeHack Software"
description: "25 checks every new website must pass before it goes live: forms, mobile, speed, SEO, tracking, GDPR and security."
h1: "Website launch checklist: 25 checks from a QA engineer"
author_name: "Nikolay Kashev"
category_label: "QA and quality"
image: "/assets/images/blog/checklist.webp"
image_alt: "A hand checks off items in a notebook checklist"
image_credit: "Photo: Jakub Żerdzicki / Unsplash"
read_time: "9 min read"
cta_title: "Want someone to check your website?"
cta_text: "We will go through all checks and give you a clear list of what to fix."
cta_url: "/en/services/qa-testing/"
cta_button: "QA and testing"
---

The new website is ready, the design is approved, everyone is waiting to launch. This is exactly when the most costly mistakes are missed: a form that does not send, a button that does not work on iPhone, or Google that cannot index the site.

I worked for years as a QA engineer on international projects, where nothing goes live without a check. Here is the checklist we use for every website before launch. You can also go through it yourself.

## Functionality

1. **Forms really send.** Send a test lead from every form and check that the email arrives. Check the spam folder too.
2. **Messages after submit are clear.** The visitor must see the lead was received, and on error, what to do.
3. **Required fields are validated.** Try to send an empty form and a wrong email.
4. **Phone and email are clickable.** On a phone, tapping the number must start a call.
5. **All links work.** No 404 errors, including in the menu and footer.
6. **The online store completes a full order.** Add to cart, shipping, payment, confirmation email. Test at least one payment method in test mode.

## Mobile and browsers

7. **The site looks good on a phone.** Test on a real iPhone and Android, not only in the desktop browser.
8. **No horizontal scrolling.** No element should go outside the screen.
9. **Buttons are big enough** to tap with a finger.
10. **The menu works on mobile.** It opens, closes, and all links in it work.
11. **Checked in Chrome, Safari and Firefox.** Safari on iPhone is the most common source of surprises. Also check browsers with blockers like Brave.

## Speed

12. **Google PageSpeed score is above 80 on mobile.** Run a check at [pagespeed.web.dev](https://pagespeed.web.dev/).
13. **Images are optimized.** WebP or AVIF format, the right size, not a 5 MB photo for a small icon.
14. **The main image loads first**, and the others on scroll (lazy loading).

## SEO

15. **Every page has a unique title and description.**
16. **Only one H1 per page** and a logical structure of headings.
17. **The site is not blocked for Google.** Check for `noindex` and `Disallow: /` in robots.txt. This is a classic mistake when a site is copied from a test environment.
18. **There is a sitemap.xml** and it is submitted to Google Search Console.
19. **Redirects from the old site work.** If URLs change, old ones must lead to new ones with a 301 redirect, or you lose rankings.
20. **Images have alt text** that describes what is on them.

## Tracking and GDPR

21. **Google Analytics 4 counts visits.** Check the "Realtime" report.
22. **Leads are counted as conversions**, only on successful submit. More on this in the article [why your ads show 0 conversions](/en/blog/why-your-ads-show-zero-conversions/).
23. **The cookie banner works and really stops the tags** before consent. There is a privacy policy.

## Security and backups

24. **The site is on HTTPS** with no browser warnings.
25. **There is a backup and an update plan.** Especially with WordPress: who will update the core, theme and plugins, and how often.

## A tip from QA practice

Do not test only the "happy path". Try to break the site: send the form twice, go back in the middle of checkout, open the site on an old phone. Your clients will do all of this, on day one.

And most important: **test again after every change.** One small fix in the theme can break the form that worked yesterday.

If you do not have time to go through everything, we can do it for you. An independent check by someone who did not build the site finds bugs the team no longer sees.
