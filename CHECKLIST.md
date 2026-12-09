# Before you publish: checklist

All content comes from your CV or from your public repository READMEs. Nothing was invented.
The items below need your input or confirmation. Edit everything in `assets/js/content.js`.

## Please confirm (currently shown on the site)

- [ ] **Preferred name.** The hero shows "Jeyaganesh Kalaippiriyan" and the header shows "Kalai-08". Should the site greet visitors as "Kalai"?
- [ ] **Title.** "Computer Science and Engineering undergraduate". Your CV says "first-year", but your two finished semesters suggest you may be in year 2 now, so the year was left out.
- [ ] **Current focus.** "Building ForecastIQ with a teammate…" was taken from the ForecastIQ README. Is that right?
- [ ] **Location.** "Colombo, Sri Lanka". Your street address is deliberately not shown.
- [ ] **ForecastIQ, "What I did".** The README says both of you build every layer together. Add anything you personally led.
- [ ] **Nano Processor.** The site links to `advanced_nano_processor_team_49` and its Vercel site. `Nano_Processor_Team_49` has the same README, so it is not shown. Are these the same project at two stages? Is the Vercel page the right "Project site"?
- [ ] **Smart Campus Event Management Dashboard.** This is shown from your CV, with no link. `SCED_Project` on GitHub describes a *task-management app with email reminders*, which doesn't match. Is it the same project? If so, add the repo link and fix the summary. If not, does it have its own repo or demo?
- [ ] **Skills.** Copied from your CV's Technical Skills section. Remove anything you wouldn't want to be asked about in an interview.

## Missing (nothing is shown until you add it)

- [ ] **Resume.** `links.resume` is empty because your CV includes your phone number and home address. Add a public version (see README).
- [ ] **Dates** for the Mora Exams and TLA roles, and the years for your A/L and O/L results (optional).
- [ ] **Project screenshots** (optional; none were invented).
- [ ] **`site.url`.** Set it after deploying, so link previews on LinkedIn and WhatsApp show the image.

## Hidden projects (set `show: true` once filled in)

- [ ] **Pintos.** This is a teaching OS from Stanford, via a JHU course, so it is coursework on someone else's code. Add which labs you completed: `[ADD WHICH ASSIGNMENTS YOU COMPLETED]` and `[ADD YOUR SPECIFIC CONTRIBUTIONS]`.
- [ ] **Mora Exams website.** This is a fork of the official repo. Add what you changed: `[ADD WHAT YOU CHANGED OR BUILT]`. Your volunteer role already appears under Experience.

## Links: please click each one

My workspace couldn't open these sites, so I could not check that they load. They come from your CV or your GitHub profile:

- [ ] https://secure-ml-platform-1.onrender.com (free tier, so it may take a minute to wake)
- [ ] https://brightbuy-zeta.vercel.app
- [ ] https://advancednanoprocessorteam49.vercel.app
- [ ] https://moraexams.org
- [ ] https://www.linkedin.com/in/kalaiblazer

I *did* confirm that all the GitHub repositories exist and are public, and I read their READMEs.
Run `npm run check:links` to test every link at once.

## Privacy choices made for you

- Your phone number, street address and university index number (from the BrightBuy README) are **not** on the site.
- The Secure ML demo login from your README is not repeated on the site.
