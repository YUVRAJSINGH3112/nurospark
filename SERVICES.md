# NuroSpark service pages

The redesigned pages use the public site’s [about page](https://www.nurospark.com/about-us), [faculty list](https://www.nurospark.com/), [counselling directory](https://www.nurospark.com/counsellors), [assessment library](https://www.nurospark.com/assessment), [career test](https://www.nurospark.com/start-free-assessment), and [contact page](https://www.nurospark.com/contact-us).

## Hosted services

- Counsellor IDs, current profile paths and display names are in `lib/counsellors.ts`. Several historical paths use a different name. The official booking form for each path was checked against the displayed profile.
- The nine assessment IDs are in `lib/assessments.ts`. The quizzes, career assessment, session requests and their results stay on NuroSpark’s existing site. This frontend does not collect questionnaire responses or counselling records.
- The career test introduction specifies 25 questions across five sections, taking 12–15 minutes. That is the estimate used here.
- The site contact page gives a different office address from the navigation panel. The new page uses the contact page’s office details, lists both phone numbers and asks visitors to confirm before visiting.

Before replacing the existing www site, retain the hosted assessment routes on the original backend and update the booking handoff to a separate booking origin or path. Otherwise the handoff will lead back to this frontend. Contact details, qualifications and imagery should be reconfirmed by NuroSpark before launch.

## Images

The site’s published SVGs contain the following embedded photographs. They were exported and encoded as WebP for responsive display.

| Local file under `public/services` | Source |
| --- | --- |
| support.webp | [About us](https://www.nurospark.com/assets/img/ounse.svg) |
| counselling.webp | [Counselling](https://www.nurospark.com/assets/img/professional_counseling.svg) |
| learning.webp | [Psychology courses](https://www.nurospark.com/assets/img/mental%20health%20journaling.svg) |
| assessments.webp | [Assessment](https://www.nurospark.com/assets/img/mental_health_evaluation.svg) |
| books.webp | [Daily insights](https://www.nurospark.com/assets/img/daily-insight.svg) |

The 13 portraits under `public/people` come from each named entry in the [counsellor directory](https://www.nurospark.com/counsellors). Seven entries have only a company logo there. Those use initials here.
