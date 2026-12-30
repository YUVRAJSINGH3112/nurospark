// The original assessment service owns the questionnaires, responses and reports.
export const assessmentGroups = [
  {
    label: "Daily life",
    topics: [
      { id: 9, title: "Stress awareness", intro: "Notice how pressure shows up in your day." },
      { id: 7, title: "Digital stress", intro: "Consider how you feel after using a device or scrolling social media." },
      { id: 8, title: "Work-life balance", intro: "Look at the time and energy you have left after work." },
    ],
  },
  {
    label: "Mood and health",
    topics: [
      { id: 4, title: "Am I sad or depressed?", intro: "Reflect on how long you’ve felt low and what has changed for you." },
      { id: 5, title: "Depression test", intro: "Check in with your mood, interest in activities and energy." },
      { id: 6, title: "Sleep and mental health", intro: "Think about your sleep patterns and how rested you feel." },
      { id: 3, title: "Eating disorder test", intro: "Reflect on food, body image and eating habits." },
    ],
  },
  {
    label: "Family and learning",
    topics: [
      { id: 10, title: "Parenting style and skills", intro: "Consider how you respond to your child’s emotions and behaviour." },
      { id: 11, title: "Psychology test", intro: "Explore familiar situations involving exams, family and relationships." },
    ],
  },
];
