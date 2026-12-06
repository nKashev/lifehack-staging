---
layout: post
lang: en
permalink: /en/blog/why-your-ads-show-zero-conversions/
alt_url: /blog/zashto-reklamite-pokazvat-0-konversii/
title: "Why Google Ads and Facebook Show 0 Conversions: 7 Reasons | LifeHack Software"
description: "You pay for ads, clients come, but Google Ads and Meta show 0 conversions? Here are the 7 most common reasons and how to check each one yourself."
h1: "Why Google Ads and Facebook show 0 conversions: 7 reasons and how to fix them"
author_name: "Nikolay Kashev"
category_label: "Ads and tracking"
image: "/assets/images/blog/analytics-dashboard.webp"
image_alt: "Analytics dashboard with user activity charts"
image_credit: "Photo: 1981 Digital / Unsplash"
read_time: "7 min read"
cta_title: "Do your ads show wrong numbers?"
cta_text: "We will check your tracking and tell you exactly what does not work."
cta_url: "/en/services/tracking-and-conversions/"
cta_button: "Tracking audit"
---

You pay for ads on Google or Facebook. The phone rings, leads come through the form. But Google Ads or Meta Ads Manager says **0 conversions**.

This is one of the most common problems we see, and it is more dangerous than it looks. When the ad platform does not see conversions, it cannot find more people like your clients. You spend budget, and the algorithm learns from wrong data.

The good news: the reasons are almost always the same. Here are the seven most common ones and how to check each.

## 1. The tag is not on the website at all

Sounds obvious, but it happens often. The site was changed, the theme was updated, and the Google Ads or Meta Pixel code is simply gone.

**How to check:** install the **Google Tag Assistant** or **Meta Pixel Helper** extension for Chrome and open your site. If they see no tag, this is the problem.

## 2. The conversion counts on click, not on submit

Many setups count a conversion when a person clicks "Send". But if the form returns an error, there is no lead, and the platform still counts it. The opposite is also common: the form sends without a page reload and the event never fires.

**How to check:** send a test lead and see in **GA4 DebugView** or **Meta Events Manager** when exactly the event appears. The conversion must be only on a successful submit.

## 3. GA4 events are not imported into Google Ads

You may see leads in Google Analytics and nothing in Google Ads. The reason is that the GA4 event is not marked as a **key event**, or it is not imported as a conversion in Google Ads. Another common reason is that the two accounts are not linked at all.

**How to check:** in Google Ads open **Goals > Conversions** and see if the action is there and what its status is. "Inactive" or "No recent conversions" is a clear sign.

## 4. The cookie banner blocks everything, or nothing

Since 2024 advertisers in the EU must use **Consent Mode v2**. If the banner is not connected correctly, there are two bad options:

- tags never turn on, even when the visitor accepts, so you see nothing
- tags run before consent, which breaks GDPR

There is also a third, hidden problem: some browsers like Brave hide the cookie banner completely. Then the visitor never gives consent and conversions are not counted. We found this on our own website.

**How to check:** open the site in an incognito window, accept cookies, and see in Tag Assistant if the consent status changes to "granted".

## 5. Double counting

The opposite problem: the platform shows more conversions than you really have. Usually the tag is added twice, for example once in the theme and once via Google Tag Manager or a plugin. Or the "thank you" page reloads and every reload counts.

**How to check:** compare conversions in the ad platform with the real leads in your email or CRM for the same period. A big difference is a sign of a problem.

## 6. Calls and messages are not counted

Many clients do not use the form. They tap the phone number, WhatsApp or Viber. If these clicks are not set up as conversions, your most valuable clients are invisible to the ads.

**How to check:** tap the phone number on your site from a phone and see if an event appears in GA4 DebugView.

## 7. Blockers, iOS and no Conversions API

Some visitors use ad blockers, and iPhones limit tracking. If you rely only on the Pixel in the browser, Meta loses part of the conversions.

**The fix** is the **Meta Conversions API** and **Google Enhanced Conversions**. They send the data in a more reliable way, while respecting the visitor's consent.

## How to approach it: like a tester, not like a marketer

I come from software testing. I worked as a QA and Full-Stack Test Engineer on international projects, where one unchecked change can cost a lot. The same approach works for ads:

1. **Write a list** of all actions that are valuable for your business: form, call, WhatsApp, purchase.
2. **Test each one** end to end, on desktop and on mobile.
3. **Check** that the event reaches GA4, Google Ads and Meta.
4. **Repeat the check** after every change on the site.

It sounds like a lot of work, but it is much cheaper than months of ads optimized on wrong data.

> If you do not know which ad brings you clients, you are paying blind.

If you want us to do it for you, see our [tracking and conversions](/en/services/tracking-and-conversions/) service, or how we set up [Google Ads](/en/services/google-ads/) and [META ads](/en/services/meta-ads/).
