// Slugs, application titles and fee information follow NuroSpark's public
// course detail pages. Keep the exact form title even when the display is shorter.
export const categories = [
  { slug: "certification-courses", label: "Certification", title: "Certification courses" },
  { slug: "short-courses", label: "Short courses", title: "Short courses" },
  { slug: "diploma-courses", label: "Diploma", title: "Diploma courses" },
  { slug: "masters-course", label: "Master’s", title: "Master’s courses" },
] as const

export type Category = (typeof categories)[number]["slug"]

export type Course = {
  category: Category
  slug: string
  title: string
  applicationTitle?: string
  photo: number
  summary: string
  months: number | null
  fee: number
  eligibility: string
  topics: [topic: string, description: string][]
}

const open = "Class 12 pass, graduates and working professionals from any stream."
const graduate = "Graduates and working professionals, including educators, counsellors, social workers and healthcare professionals."

export const courses: Course[] = [
  {
    category: "certification-courses",
    slug: "nurospark",
    title: "Certificate in Counselling Psychology",
    applicationTitle: "Certificate in Counselling Psychology | 6-Month Practical Training",
    photo: 3958423,
    summary: "How do you begin a conversation when someone is struggling? Practise listening, asking thoughtful questions and building trust through role plays and case discussions.",
    months: 6, fee: 32000, eligibility: open,
    topics: [
      ["The counsellor’s role", "Explore the differences between counselling and therapy, and learn how ethics and boundaries shape a session."],
      ["Listening and responding", "Practise reflection and active listening. Learn how to keep case notes and explore cognitive, creative and narrative approaches."],
      ["Putting skills into practice", "Work through scenarios involving work stress, anxiety and relationships. Bring the skills together in mock sessions and a final assessment."],
    ],
  },
  {
    category: "diploma-courses",
    slug: "child-psychology-parenting-diploma",
    title: "Diploma in Child Psychology and Parenting",
    photo: 4814873,
    summary: "Explore how children develop and how parents and teachers can respond to change. Use case studies to work through difficult conversations at home and in school.",
    months: 12, fee: 72000, eligibility: graduate,
    topics: [
      ["Growing up", "Study how family life influences children’s physical, social, emotional and cognitive development."],
      ["Language and behaviour", "Explore attachment, language development, developmental differences and the role of screening tools."],
      ["Supporting families", "Compare approaches to child psychotherapy, parent training and rehabilitation."],
      ["Everyday parenting", "Practise talking with children about mistakes, setting expectations and reflecting on your own reactions."],
      ["Parent coaching", "Study cases involving stress, different support needs and collaboration with schools and communities."],
    ],
  },
  {
    category: "short-courses",
    slug: "relationship-couples-counseling-skills",
    title: "Relationship & Couples Counselling Skills",
    applicationTitle: "Relationship & Couples Counseling Skills",
    photo: 691045,
    summary: "Explore what happens when communication breaks down. Practise guiding conversations about trust and conflict in couples and families.",
    months: 3, fee: 12500, eligibility: open,
    topics: [
      ["Communication", "Recognise the moments when partners stop hearing each other and consider how a counsellor might guide the conversation."],
      ["Conflict", "Explore common sources of disagreement in relationships and practise beginner counselling techniques."],
      ["Trust", "Discuss how trust shapes a relationship and the limits of basic guidance when couples need specialist help."],
    ],
  },
  {
    category: "certification-courses",
    slug: "wwwnurosparkcomcertificate-in-positive-psychology",
    title: "Certificate in Positive Psychology",
    applicationTitle: "Certificate in Positive Psychology | 6-Month Practical Course",
    photo: 19055351,
    summary: "What helps people thrive? Study the psychology of happiness and resilience, then design a set of practices you can use at work or at home.",
    months: 6, fee: 32000, eligibility: open,
    topics: [
      ["Understanding happiness", "Explore how researchers such as Martin Seligman and Abraham Maslow approach well-being and human needs."],
      ["Resilience and mindfulness", "Consider how beliefs influence confidence and practise mindfulness in everyday situations."],
      ["Coaching for growth", "Learn to spot barriers to well-being and use a four-step coaching approach to set goals."],
      ["A personal project", "Apply positive psychology to relationships and work. Build your own collection of well-being exercises."],
    ],
  },
  {
    category: "diploma-courses",
    slug: "comdiploma-in-counselling-psychology",
    title: "Diploma in Counselling Psychology",
    applicationTitle: "Diploma in Counseling Psychology",
    photo: 5699451,
    summary: "Follow the arc of a counselling relationship from a first meeting to a closing session. Explore how different approaches can help people express what they are experiencing.",
    months: 12, fee: 63000, eligibility: open,
    topics: [
      ["The therapeutic relationship", "Study the stages of a session, the role of assessment and professional responsibilities around confidentiality."],
      ["Hypnotherapy", "Trace the history of hypnosis and examine how practitioners describe suggestion and hypnotic states."],
      ["Behavioural psychology", "Explore reinforcement and behavioural assessment. Examine how goals and feedback can shape behaviour."],
      ["Counselling practice", "Compare individual, group, workplace and relationship settings through case discussions."],
      ["Creative expression", "Explore how play, visual art, movement and journalling feature in expressive approaches."],
    ],
  },
  {
    category: "masters-course",
    slug: "master-in-psychology",
    title: "Master in Psychology",
    photo: 16504588,
    summary: "Study psychology over four semesters with NuroSpark and MIT University, Sikkim. Join live weekend classes, discuss cases with mentors and develop a research project.",
    months: 24, fee: 250000, eligibility: "A bachelor’s degree in any recognised discipline.",
    topics: [
      ["Semester 1 · Mind and behaviour", "Connect the history of psychology with biological and cognitive perspectives on learning, memory and motivation."],
      ["Semester 2 · Development and assessment", "Study personality and social development alongside assessment, statistics, research methods and ethics."],
      ["Semester 3 · Applied psychology", "Compare clinical, counselling, child, health, organisational and positive psychology."],
      ["Semester 4 · Practice and research", "Work on case formulation, supervised practice and a research project or dissertation."],
    ],
  },
  {
    category: "certification-courses",
    slug: "introduction-measurement-estimating-ad-dasd",
    title: "Certificate in School Counselling",
    photo: 6929193,
    summary: "Learn to support students facing academic pressure, peer conflict and decisions about their future. Design a counselling plan for a school as your final project.",
    months: 6, fee: 32000, eligibility: graduate,
    topics: [
      ["Students and development", "Explore how children and adolescents experience academic expectations and changing peer relationships."],
      ["Challenges at school", "Work through school scenarios involving bullying, anxiety and behaviour in the classroom."],
      ["Working with families", "Consider how teachers, parents and counsellors can help a student make academic and career choices."],
      ["A school counselling plan", "Use role plays and case studies to design a school-based intervention for your capstone project."],
    ],
  },
  {
    category: "short-courses",
    slug: "child-behavior-management-course-parenting-psychology",
    title: "Child Behaviour Management & Parenting Psychology",
    applicationTitle: "Child Behavior Management Course | Parenting Psychology |",
    photo: 4473992,
    summary: "Look at the needs behind a child’s behaviour. Explore practical ways for parents, caregivers and teachers to respond to difficult moments.",
    months: 3, fee: 15500, eligibility: open,
    topics: [
      ["Children’s needs", "Explore the connection between a child’s psychological needs and the behaviour adults observe."],
      ["Responding to behaviour", "Consider different ways to respond when a child struggles at home or in a classroom."],
      ["Caregiver support", "Learn how to discuss behavioural concerns with parents and recognise when specialist support may be needed."],
    ],
  },
  {
    category: "diploma-courses",
    slug: "coursediploma-in-organizational-psychology",
    title: "Diploma in Industrial & Organizational Psychology",
    photo: 5668840,
    summary: "Study how people work together. Examine motivation, trust, conflict and workplace culture through the decisions managers and HR teams make.",
    months: 12, fee: 85000, eligibility: graduate,
    topics: [
      ["People at work", "Study motivation, productivity and the part that organisational values play in team collaboration."],
      ["Workplace well-being", "Explore the role of workplace counselling in discussions about stress, burnout and conflict."],
      ["Emotional intelligence", "Consider how self-awareness, empathy and personality influence leadership decisions."],
      ["Workplace interventions", "Compare the roles of managers, counsellors and therapists in employee support and crisis response."],
      ["Executive coaching", "Explore career development, coaching across seniority levels and the psychology of organisational change."],
    ],
  },
  {
    category: "certification-courses",
    slug: "comcertificate-in-child-psychology",
    title: "Certificate in Child Psychology",
    photo: 7299902,
    summary: "Follow a child’s development from infancy through adolescence. Explore the connections between attachment, language, learning and behaviour.",
    months: 6, fee: 32000, eligibility: open,
    topics: [
      ["Child development", "Compare developmental theories and examine the influence of family and environment."],
      ["Learning and emotions", "Explore attachment, language acquisition and childhood challenges alongside an introduction to cognitive testing."],
      ["Assessment and support", "Discover how professionals use screening tools, child psychotherapy and parent coaching."],
      ["Working with parents", "Consider changes in parenting as children grow. Practise conversations about mistakes and expectations."],
    ],
  },
  {
    category: "short-courses",
    slug: "leadership-psychology-emotional-intelligence-course-team-management-training-psychology-of-leadership",
    title: "Psychology of Leadership & Emotional Intelligence",
    photo: 6457537,
    summary: "Practise leading a team through challenging moments. Use live simulations to explore the role of emotional intelligence in workplace decisions.",
    months: 3, fee: 15000, eligibility: open,
    topics: [
      ["Leading with empathy", "Examine how emotions shape communication and how people experience a manager’s decisions."],
      ["Team motivation", "Consider the psychology behind motivation and how a leader can respond to a team’s needs."],
      ["Leadership in action", "Bring these ideas into real-time leadership simulations based on workplace challenges."],
    ],
  },
  {
    category: "diploma-courses",
    slug: "wwwnurosparkcomdiploma-counselling-clinical-psychology",
    title: "Diploma in Counselling & Clinical Psychology",
    photo: 5538632,
    summary: "Study the questions clinical psychologists ask, the tools they use and the ethics behind their decisions. Explore counselling approaches through guided case work.",
    months: 12, fee: 128000, eligibility: graduate,
    topics: [
      ["Clinical foundations", "Explore professional ethics, cultural context and the role of clinical interviews."],
      ["Psychological assessment", "Compare observation and self-monitoring with personality, cognitive and neuropsychological assessments."],
      ["Understanding mental disorders", "Study how clinical frameworks describe anxiety, trauma, mood disorders and developmental conditions."],
      ["Counselling approaches", "Compare person-centred, cognitive behavioural and family systems approaches to psychotherapy."],
      ["Case work and rehabilitation", "Explore case formulation, crisis response and rehabilitation across school, workplace and community settings."],
    ],
  },
  {
    category: "certification-courses",
    slug: "httpsnurosparkcomcertificate-in-life-coaching",
    title: "Certificate in Life Coaching",
    photo: 9064787,
    summary: "Learn to guide a client from an open question to a specific goal. Practise coaching conversations that draw on self-awareness, listening and reflection.",
    months: 6, fee: 45000, eligibility: "Graduates and working professionals from any stream.",
    topics: [
      ["Purpose and scope", "Explore the ethics of coaching, models for a session and ways to agree on goals."],
      ["Core coaching skills", "Practise active listening and examine how beliefs affect confidence and time management."],
      ["Life coaching", "Explore coaching in career, well-being, relationship and group settings."],
      ["Executive coaching", "Consider how a leader’s responsibilities affect delegation, communication and responses to change."],
      ["Emotional intelligence", "Study emotional awareness, expression and self-management in work and relationships."],
      ["Coaching practice", "Discuss cases and practise coaching across cultures. Complete a project and an oral assessment."],
    ],
  },
  {
    category: "diploma-courses",
    slug: "wwwnuorsparkcomcoursesdiploma-in-guidance-and-counselling",
    title: "Diploma in Guidance and Counselling",
    photo: 7176244,
    summary: "Explore guidance across school, family and relationship settings. Practise using assessment information and counselling skills to help people consider their options.",
    months: 12, fee: 96000, eligibility: graduate,
    topics: [
      ["Foundations of guidance", "Study counselling approaches, professional boundaries and the differences between online and in-person sessions."],
      ["Interviews and assessment", "Explore clinical interviews and approaches to personality, intelligence and cognitive assessment."],
      ["Therapeutic relationships", "Consider how trust develops during a session and compare different approaches to therapy."],
      ["Children and families", "Examine the role of development and attachment in everyday parenting challenges."],
      ["Relationships and marriage", "Study communication barriers, conflict and the role of cultural expectations in relationships."],
    ],
  },
  {
    category: "certification-courses",
    slug: "httpswwwnurosparkcomtherapy",
    title: "Certificate in Therapy",
    photo: 7176323,
    summary: "Explore how therapeutic conversations change across a lifetime. Follow guided cases involving children, adults, couples and older people.",
    months: 6, fee: 32000, eligibility: graduate,
    topics: [
      ["Therapeutic communication", "Discuss professional boundaries, listening and non-verbal cues that help a therapist establish rapport."],
      ["Children and adolescents", "Explore how practitioners use play, art and other forms of expression with young people."],
      ["Adults and relationships", "Study approaches to emotional regulation, women’s experiences and common sources of conflict for couples."],
      ["Ageing and trauma", "Consider questions of identity, purpose and memory in later life, and examine approaches to trauma."],
    ],
  },
  {
    category: "diploma-courses",
    slug: "dioloma-in-psychotherapy",
    title: "Diploma in Psychotherapy",
    applicationTitle: "Diploma in Psychotherapy (1 Year) – Heal, Guide & Transform Lives | NuroSpark",
    photo: 7699530,
    summary: "Compare major schools of psychotherapy and see how they shape work with individuals and families. Develop your skills through simulations and supervised practice.",
    months: 12, fee: 83000, eligibility: open,
    topics: [
      ["Origins and ethics", "Explore how psychotherapy developed and what responsibilities practitioners hold."],
      ["Schools of therapy", "Compare psychodynamic, humanistic, cognitive behavioural, existential and Gestalt perspectives."],
      ["Specialist approaches", "Study family, group, trauma-focused and creative therapies."],
      ["From assessment to a plan", "Use role plays to practise building trust and organising case information."],
      ["Advanced approaches", "Explore dialectical behaviour therapy, mindfulness, solution-focused work and crisis intervention."],
      ["Supervised practice", "Take part in supervised sessions and case discussions before the final assessment."],
    ],
  },
  {
    category: "certification-courses",
    slug: "3-month-certificate-course-in-applied-psychology-mental-well-being",
    title: "Certificate in Applied Psychology & Mental Well-being",
    applicationTitle: "3-Month Certificate Course in Applied Psychology & Mental Well-being",
    photo: 3808060,
    summary: "Start with familiar experiences such as feeling under pressure or navigating a disagreement. Learn how psychology helps explain these moments and practise responding with empathy.",
    months: 3, fee: 18500, eligibility: open,
    topics: [
      ["Psychology in daily life", "Explore how emotions affect behaviour and what emotional intelligence means at home and at work."],
      ["Mental well-being", "Study stress, resilience and communication in relationships."],
      ["Counselling skills", "Practise active listening and empathy through case discussions and role plays before the final assessment."],
    ],
  },
  {
    category: "diploma-courses",
    slug: "wwwnurosparkcomdiploma-in-career-psychology",
    title: "Diploma in Career Psychology",
    photo: 7959832,
    summary: "Study how people make decisions about education, work and career changes. Explore how to combine assessment results with what a person tells you about their interests.",
    // The overview and duration fields on the live course page disagree.
    months: null, fee: 55000, eligibility: open,
    topics: [
      ["Career conversations", "Explore the ethics of guidance, education pathways and the role of parents in young people’s decisions."],
      ["Psychometric tools", "Study how career counsellors interpret intelligence, personality and competency assessments."],
      ["Work and change", "Examine career transitions, work stress and work-life balance through counselling cases."],
      ["International opportunities", "Explore overseas study, job searches, skills development and career planning."],
    ],
  },
]

export function coursePath(course: Pick<Course, "category" | "slug">) {
  return `/course/${course.category}/${course.slug}`
}

export function feeLabel(fee: number) {
  return `₹${fee.toLocaleString("en-IN")}`
}
