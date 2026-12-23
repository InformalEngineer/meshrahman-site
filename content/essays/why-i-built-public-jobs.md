---
title: "I built a job board for public-sector jobs in the GTA"
date: "2026-12-23T12:00:00.000Z"
tags: [builds, career]
excerpt: "278 employers, 189 career sites, two dozen different hiring systems, and a chart that shows nobody posts a job on a Saturday."
---

So there is no one place to look for a public-sector job in Ontario. Every city, region, hospital, college and agency runs its own career site, and none of them talk to each other. If you want "anything in the GTA that pays more than $80,000 CAD and is not a night shift", the honest answer used to be: open a few dozen tabs, and then do it again next week. I built [Public Jobs](https://publicjobs.meshrahman.com) so that is one search instead.

What it does is not complicated. Four times a day a small program reads the career sites of 189 public employers across the GTA and southern Ontario, tidies up what it finds (a clean title, the town, the pay, the closing date, a category), and rebuilds the whole site. As I write this that is 4,043 open postings, and 2,703 of them are in the GTA, meaning Toronto, Peel, York, Durham and Halton. Every posting links back to the employer and you still apply on their site. I am not in the middle of anything, I just saved you the tabs.

Here is the part nobody tells you. Those 189 sites run on about two dozen different hiring systems. Workday and SuccessFactors have 25 employers each, then Njoyn, ADP, Taleo and a bunch I had never heard of, plus 31 employers whose careers page is just a plain web page that somebody updates by hand. Every one of those needed its own little reader. The first version took three days (December 7 to 9, I checked the commit log), and most of that time went into the readers and into rules for sorting jobs into categories. The rules get things wrong. Early on it filed hospital security guards under police, which is the kind of mistake you only find by reading the output.

Another 89 employers are on the site as a link only. Their career sites either tell bots to stay out, block automated requests, or need you to sign in, so the program respects that and sends you to their careers page instead of copying anything. It also reads at most one page a second from any one site and never signs in to anything (I would like to stay friends with the IT departments).

Once you have all the postings in one place, the data says some things on its own. Health care is most of it. 2,328 of the 4,043 postings are hospitals and health care, that is 58%, and Sunnybrook alone has 443 open postings, which is more than every provincial and federal agency on the list combined (243). If you want government-government work there is a "government only" button and it cuts the list to 1,269.

Nobody posts on weekends. Since December 7 the site has seen 2,663 postings open and 2,187 close. On a weekday about 222 new ones show up. On a weekend the average is less than one. I knew this in theory, it is still funny as a chart, so there is a chart.

Pay turned out better than I expected. 75% of the postings actually say what they pay, and the middle posting in the GTA works out to about $83,000 CAD a year (I count hourly jobs as full-time at 35 hours a week, which flatters the casual part-time ones a bit, so take it as a rough number). Category pages show the same thing, so you can see what the middle IT or engineering posting pays before you read a single one. The number that actually hurts is closing dates. Only 41% of postings list one, so the ones that do get their own "closing soon" page.

It costs $0 a month. The site is static files on Cloudflare's free plan, the reading happens on GitHub Actions (free for a public repository), and it lives on a subdomain of this site, which I was paying for anyway. The whole thing is about 4,960 files and rebuilds in under 10 seconds. There are no accounts and nothing tracking you. If you save a job it is saved in your own browser and nowhere else, which also means I could not sell your data if I wanted to, because I do not have it.

If I did it again I would start with the GTA. I built it for all of southern Ontario first (Windsor to Ottawa and up to Sudbury) because the program does not care how far it reads, and then the GTA turned out to be two thirds of all the jobs. So the newest version treats it as its own place. There is a GTA page, "GTA" works in the search box, and there is a map of where the jobs are, with Toronto as one very large gold circle.

It is at [publicjobs.meshrahman.com](https://publicjobs.meshrahman.com). If your employer is missing, or something landed in the wrong category, tell me through the [contact page](/contact/) and I will fix it.
