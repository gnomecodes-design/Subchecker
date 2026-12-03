# Subchecker
A Subscription &amp; Forgotten Trial Spotter
# SubCheck — Subscription & Trial Spotter

**[View Live Demo](https://yourusername.github.io/subcheck/)**

A lightweight web calculator where you enter monthly or annual subscriptions and renewal/trial end dates, see your true monthly and annual spend in £, and spot renewals due within 7 days.

---

## Problem Statement
People often lose track of free trials and small recurring charges because monthly prices feel small on their own until they add up over a year or renew unexpectedly.

## Target User
Cost-conscious consumers who want a quick way to audit recurring household spending and upcoming trials without linking a bank account.

## v1 Scope (What I Built)
* **Summary Cards:** Live totals showing combined Monthly Spend and Annualised Spend in £.
* **Subscription Form:** Inputs for service name, cost, billing cycle (monthly or annual), and next renewal or trial end date.
* **7-Day Renewal Warning:** Highlights items due within the next 7 days so users can cancel unwanted trials in time.
* **Soonest-First Sorting:** Automatically orders upcoming renewals from soonest to latest.
* **Browser Persistence:** Saves entries in `localStorage` so they stay on the page after a refresh.

## What I Cut for v1 (Product Trade-Offs)
* **Open Banking API connection:** Left out bank linking to avoid privacy and security complexity in v1 and keep setup instant.
* **Automated email or push alerts:** Kept the app lightweight and client-side so it could ship in a weekend without a backend server.
* **User accounts and multi-device sync:** Focused on single-browser simplicity first.

## Success Metric (How I'd Measure v1)
* **Primary Metric:** Average number of subscriptions or trials added per session.
* **Secondary Metric:** Percentage of users who return within 30 days to check upcoming renewals.

## Tech Stack & What I Learned
* **Built with:** HTML, CSS, and JavaScript (`localStorage`) — hosted on GitHub Pages.
* **What I Learned:** Working with JavaScript dates to calculate days remaining, sorting and converting monthly vs. annual costs dynamically, and saving data in the browser.