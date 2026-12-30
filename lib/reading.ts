// Curated from the NuroSpark /blogs, /news and /e-books indexes.
// The article index supplies the date. The individual pages use a shared placeholder date.
export type Section = "resources" | "blogs" | "news" | "e-books";

export type Story = {
  section: "blogs" | "news";
  topic: string;
  title: string;
  date: string;
  slug: string;
};

export const stories: Story[] = [
  { section: "blogs", topic: "Learning", title: "Screen time, short videos and student attention", date: "2026-10-03", slug: "student-attention-screen-time-reels-psychology" },
  { section: "news", topic: "Society", title: "Why do we judge before hearing the facts?", date: "2026-07-02", slug: "how-psychology-can-prevent-mental-health-crises" },
  { section: "blogs", topic: "Learning", title: "Beyond RCI approval, what skills matter in practice?", date: "2026-06-12", slug: "beyond-rci-skills-experience-psychology-career" },
  { section: "blogs", topic: "Learning", title: "Psychology as an everyday skill", date: "2026-05-27", slug: "httpsnurosparkcomblogpsychology-is-for-everyone" },
  { section: "news", topic: "Learning", title: "Delhi High Court ruling on the MPhil in clinical psychology", date: "2026-05-27", slug: "httpsnurosparkcomblogdelhi-high-court-rci-mphil-clinical-psychology-verdict" },
  { section: "blogs", topic: "Learning", title: "What background do RCI courses require?", date: "2026-05-23", slug: "httpsnurosparkcomblogrci-courses-psychology-background-guide" },
  { section: "blogs", topic: "Learning", title: "When does a psychology career call for an RCI-approved course?", date: "2026-05-23", slug: "httpsnurosparkcomblogdo-you-need-rci-approved-course-for-psychology-career" },
  { section: "blogs", topic: "Wellbeing", title: "Why do we overthink at night?", date: "2026-05-07", slug: "blogwhy-do-we-overthink-at-night" },
  { section: "news", topic: "The brain", title: "What happens to the brain in daylight?", date: "2026-03-24", slug: "the-solar-battery:-why-your-brain-is-powered-by-daylight" },
  { section: "blogs", topic: "Learning", title: "Choosing a psychology course in India in 2026", date: "2026-02-06", slug: "best-psychology-courses-in-india-2026-nurospark-guide" },
  { section: "blogs", topic: "Learning", title: "A 2026 guide to psychology colleges in India", date: "2026-02-06", slug: "best-psychology-colleges-in-india-2026-|-top-institutes-for-ba-ma-&-clinical-psychology-|-nurospark-guide" },
  { section: "blogs", topic: "Learning", title: "An introduction to the branches of psychology", date: "2026-02-06", slug: "what-is-psychology?-definition-branches-importance-&-best-resources-2026-|-nurospark-guide" },
  { section: "news", topic: "Children", title: "Studying screen time and ADHD symptoms in children", date: "2025-11-22", slug: "new-study-links-excessive-screen-time-to-adhd-symptoms-in-children-|-nurospark-insights" },
  { section: "news", topic: "Children", title: "Early gut development and emotional health", date: "2025-11-02", slug: "early-gut-later-mind:-how-childhood-microbiome-shapes-emotional-health" },
  { section: "news", topic: "Learning", title: "What AI research means for learning", date: "2025-10-31", slug: "redefining-possibility:-how-ai’s-protein-design-breakthrough-shapes-the-future-of-learning-&-the-mind" },
  { section: "news", topic: "Children", title: "Studying sleep and suicide risk in teenagers", date: "2025-10-24", slug: "why-teen-sleep-patterns-can-predict-later-suicide-risk-—-essentials-for-psychology-&-youth-well-being" },
  { section: "news", topic: "The brain", title: "How the brain navigates imaginary places", date: "2025-10-22", slug: "how-your-brain-navigates-imagined-maps-—-insights-for-learners-and-educators" },
  { section: "news", topic: "The brain", title: "When the two sides of the brain lose contact", date: "2025-10-21", slug: "what-happens-when-the-brain-is-disconnected" },
  { section: "blogs", topic: "The brain", title: "How music shapes memory", date: "2025-10-18", slug: "how-music-shapes-memory-and-brain-development" },
  { section: "news", topic: "Wellbeing", title: "Exploring the role of music and touch in recovery", date: "2025-10-17", slug: "how-music-and-touch-transform-emotional-healing" },
  { section: "news", topic: "The brain", title: "Social connections and the ageing brain", date: "2025-10-16", slug: "social-bonds:-the-natural-shield-against-brain-aging-|-nuro-spark" },
  { section: "news", topic: "The brain", title: "Gut microbes and the brain", date: "2025-10-14", slug: "gut-microbes-&-mental-health:-how-tiny-mutations-influence-the-brain-|-nuro-spark" },
  { section: "news", topic: "Children", title: "How self-perception shapes childhood memories", date: "2025-10-12", slug: "unlocking-childhood-memories-through-self-perception-|-nuro-spark" },
  { section: "blogs", topic: "Society", title: "World Mental Health Day 2025 at NuroSpark", date: "2025-10-10", slug: "world-mental-health-day-2025-|-breaking-the-silence-and-transforming-lives-with-nuro-spark" },
  { section: "news", topic: "Wellbeing", title: "Social skills training and schizophrenia recovery", date: "2025-10-10", slug: "social-skills-training:-a-new-key-to-schizophrenia-recovery-|-nuro-spark" },
  { section: "news", topic: "Wellbeing", title: "Researchers explore five patterns of sleep", date: "2025-10-08", slug: "5-sleep-types-that-reveal-the-secrets-of-your-mind" },
  { section: "news", topic: "Children", title: "How newborns respond to other people", date: "2025-10-06", slug: "newborn-brain-wired-for-social-awareness:-early-insights-into-human-connection-|-nuro-spark" },
  { section: "news", topic: "Learning", title: "Understanding anxiety among students", date: "2025-10-04", slug: "a-silent-crisis:-why-nearly-70%-of-students-are-battling-anxiety" },
  { section: "news", topic: "Society", title: "A brain health centre opens in Bengaluru", date: "2025-10-01", slug: "nimhans-&-c-camp-launch-brain-health-innovation-center-in-bengaluru" },
  { section: "news", topic: "Wellbeing", title: "A study of known risk factors for heart attacks", date: "2025-09-30", slug: "over-99%-of-heart-attacks-linked-to-at-least-one-known-risk-factor" },
  { section: "news", topic: "Wellbeing", title: "The role of family history in mental illness", date: "2025-09-28", slug: "most-mental-illnesses-occur-without-family-history" },
  { section: "blogs", topic: "Learning", title: "Rethinking how teams brainstorm", date: "2025-09-27", slug: "a-better-way-to-brainstorm" },
  { section: "news", topic: "The brain", title: "Everyday habits and brain ageing", date: "2025-09-26", slug: "healthy-habits-could-make-your-brain-up-to-8-years-younger-—-new-research-highlights-lifestyle-power" },
  { section: "blogs", topic: "Children", title: "A parent’s guide to the first three years", date: "2025-09-25", slug: "how-to-stimulate-your-child’s-brain-—-a-practical-guide-for-parents-(0–3-years)" },
  { section: "news", topic: "Society", title: "Project Mann supports CISF personnel and their families", date: "2025-09-25", slug: "cisf-launches-project-mann-to-support-mental-health-of-75000-personnel-&-families" },
  { section: "blogs", topic: "Society", title: "AI companions and mental health", date: "2025-09-23", slug: "ai-psychosis:-how-ai-chat-companions-impact-mental-health" },
  { section: "news", topic: "Wellbeing", title: "Air pollution and brain health", date: "2025-09-22", slug: "toxic-smog-may-harm-brain-health-raise-dementia-risk-–-nurospark-insights" },
  { section: "news", topic: "The brain", title: "Exploring the connections between stress, immunity and depression", date: "2025-09-19", slug: "new-study-reveals-link-between-stress-immune-cells-and-depression" },
  { section: "news", topic: "Society", title: "A global view of mental health", date: "2025-09-18", slug: "global-mental-health-crisis:-over-1-billion-affected-|-nurospark" },
  { section: "news", topic: "Society", title: "The shortage of school counsellors in Tamil Nadu", date: "2025-09-17", slug: "news-that-matters:-full-time-school-counsellors-missing-in-tn-schools" },
  { section: "news", topic: "The brain", title: "Studying negative thinking and the ageing brain", date: "2025-09-16", slug: "new-study-finds:-negative-thinking-can-hurt-the-aging-brain" },
  { section: "news", topic: "Children", title: "How stories feature in children’s therapy", date: "2025-09-15", slug: "bibliotherapy:-using-stories-to-boost-children’s-mental-health" },
  { section: "news", topic: "Society", title: "India’s mental health challenges", date: "2025-09-13", slug: "𝐌𝐞𝐧𝐭𝐚𝐥-𝐇𝐞𝐚𝐥𝐭𝐡-𝐂𝐫𝐢𝐬𝐢𝐬-𝐢𝐧-𝐈𝐧𝐝𝐢𝐚-—-𝐀-𝐖𝐚𝐤𝐞-𝐔𝐩-𝐂𝐚𝐥𝐥-𝐟𝐨𝐫-𝐂𝐡𝐚𝐧𝐠𝐞" },
  { section: "news", topic: "The brain", title: "What AI can hear in the human voice", date: "2025-09-12", slug: "𝐖𝐡𝐞𝐧-𝐘𝐨𝐮𝐫-𝐕𝐨𝐢𝐜𝐞-𝐓𝐞𝐥𝐥𝐬-𝐚-𝐒𝐭𝐨𝐫𝐲:-𝐀𝐈-𝐋𝐢𝐬𝐭𝐞𝐧𝐢𝐧𝐠-𝐭𝐨-𝐇𝐨𝐰-𝐖𝐞-𝐒𝐩𝐞𝐚𝐤" },
  { section: "news", topic: "Wellbeing", title: "Stress, immunity and mental health", date: "2025-09-09", slug: "the-silent-war-inside:-how-stress-impacts-your-immune-system-and-mental-health" },
  { section: "news", topic: "Children", title: "The science of a baby’s first sounds", date: "2025-09-08", slug: "the-science-of-language:-how-babbling-babies-unlock-human-communication" },
  { section: "news", topic: "Children", title: "How researchers study ADHD in children", date: "2025-09-07", slug: "how-scientists-are-understanding-adhd-in-kids" },
  { section: "news", topic: "The brain", title: "A closer look at depression and brain cells", date: "2025-09-06", slug: "depression-&-brain-cells:-simple-science-explained" },
  { section: "blogs", topic: "Wellbeing", title: "Talking about men, money and mental health", date: "2025-09-05", slug: "breaking-the-silence:-men-money-&-mental-well-being" },
  { section: "news", topic: "Children", title: "Childhood neglect and brain development", date: "2025-09-05", slug: "hidden-scars:-how-neglect-alone-reshapes-a-child’s-brain" },
  { section: "news", topic: "The brain", title: "How cognitive control changes over a lifetime", date: "2025-09-04", slug: "cognitive-control-peaks-at-27–36:" },
  { section: "blogs", topic: "Learning", title: "Learning psychology later in life", date: "2025-09-03", slug: "it’s-never-too-late-to-learn-psychology" },
  { section: "news", topic: "The brain", title: "Investigating nicotine and changes in movement with age", date: "2025-09-03", slug: "nicotine’s-role-in-slowing-age-related-motor-decline" },
  { section: "blogs", topic: "Society", title: "Counselling in India and the role of NuroSpark", date: "2025-09-01", slug: "why-counselling-matters-more-than-ever-in-india—and-how-nurospark-is-responding" },
  { section: "blogs", topic: "Society", title: "Adapting leadership to support team morale", date: "2025-09-01", slug: "how-adaptive-leadership-styles-supercharge-employee-morale" },
  { section: "blogs", topic: "Wellbeing", title: "Yoga and mental wellbeing", date: "2025-09-01", slug: "the-healing-power-of-yoga:-elevating-mental-health-in-today’s-world" },
  { section: "news", topic: "The brain", title: "How people respond differently to stress", date: "2025-09-01", slug: "📰-new-research-reveals-how-stress-styles-shape-brain-and-behavior" },
  { section: "news", topic: "Society", title: "Recognising undiagnosed autism in India", date: "2025-09-01", slug: "𝐔𝐧𝐝𝐢𝐚𝐠𝐧𝐨𝐬𝐞𝐝-𝐀𝐮𝐭𝐢𝐬𝐦-–-𝐈𝐧𝐝𝐢𝐚’𝐬-𝐒𝐢𝐥𝐞𝐧𝐭-𝐂𝐡𝐚𝐥𝐥𝐞𝐧𝐠𝐞" },
  { section: "news", topic: "Wellbeing", title: "Living with heightened sensitivity", date: "2025-09-01", slug: "the-hidden-power-of-sensitivity:-how-highly-sensitive-people-experience-mental-health" },
  { section: "news", topic: "The brain", title: "What stomach rhythms tell us about the brain", date: "2025-09-01", slug: "📰-gut-brain-connection:-stomach-rhythms-reveal-hidden-signs-of-mental-health" },
  { section: "news", topic: "The brain", title: "Researchers study specific brain cells in depression", date: "2025-09-01", slug: "depression-found-to-have-roots-in-specific-brain-cells" },
  { section: "blogs", topic: "Children", title: "A family introduction to child psychology", date: "2025-08-27", slug: "benefits-of-child-psychology:-building-a-strong-foundation-for-children" },
  { section: "blogs", topic: "The brain", title: "The psychology of colour", date: "2025-08-23", slug: "the-psychology-behinds-colours" },
  { section: "news", topic: "Wellbeing", title: "Exploring the relationship between heat and mood", date: "2025-08-23", slug: "extreme-heat-makes-people-more-negative" },
  { section: "blogs", topic: "Wellbeing", title: "What does mental freedom mean?", date: "2025-08-20", slug: "unlocking-mental-freedom-with-nurospark" },
  { section: "blogs", topic: "Wellbeing", title: "Finding confidence again after a setback", date: "2025-04-21", slug: "rebuilding-confidence-after-failure-|-psychology-insights-by-nurospark" },
  { section: "blogs", topic: "Wellbeing", title: "Managing digital stress with a therapist", date: "2025-04-21", slug: "how-therapy-helps-in-managing-digital-stress" },
  { section: "blogs", topic: "Learning", title: "How do psychologists and psychiatrists differ?", date: "2025-04-21", slug: "psychologist-vs-psychiatrist:-understanding-the-key-differences" },
];

export const books = [
  { id: "foundations", topic: "Foundations", title: "Foundation of psychology", summary: "An introduction to psychology, from behaviour to the workings of the mind.", format: "PDF" },
  { id: "together", topic: "Social psychology", title: "Together", summary: "The science of social psychology and how we relate to one another.", format: "PDF" },
  { id: "parenting", topic: "Parenting", title: "A parent’s guide to childhood", summary: "A guide for families exploring children’s mental health.", format: "PDF" },
  { id: "lifespan", topic: "Human development", title: "Lifespan development", summary: "A psychological perspective on how we change throughout life.", format: "PDF" },
  { id: "childhood", topic: "Early learning", title: "Child growth and development", summary: "How children grow, learn and interact with their surroundings.", format: "PDF" },
  { id: "milestones", topic: "Parenting", title: "Milestones of child development", summary: "A reference for following a child’s progress through the early years.", format: "PDF" },
  { id: "adhd", topic: "Mental health", title: "Understanding ADHD", summary: "A guide to attention deficit hyperactivity disorder from the National Institute of Mental Health.", format: "PDF" },
] as const;

export type Book = typeof books[number];

export function officialStory({ section, slug }: Story) {
  const path = section === "news" ? "news-details" : "blog-details";
  return `https://www.nurospark.com/${path}/${encodeURIComponent(slug)}`;
}
